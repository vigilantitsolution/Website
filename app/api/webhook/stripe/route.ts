import { NextRequest, NextResponse } from "next/server";
import { getStripeSecretKey, getStripeWebhookSecret } from "@/lib/supabase";
import { createClient } from "@supabase/supabase-js";
import { sendEmail, getWelcomeEmailHtml, getRenewalEmailHtml, getPaymentFailedHtml } from "@/lib/email";
import { generateInvoicePdfBuffer } from "@/lib/invoice";
import Stripe from "stripe";

// Initialize Supabase Admin client with Service Role Key
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
const supabaseAdmin = supabaseUrl && supabaseServiceKey
  ? createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
  : null;

export async function POST(request: NextRequest) {
  try {
    const stripeSecretKey = await getStripeSecretKey();
    const webhookSecret = await getStripeWebhookSecret();

    if (!stripeSecretKey) {
      return NextResponse.json({ error: "Stripe key not configured" }, { status: 400 });
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-01-27.acacia" as any,
    });

    const body = await request.text();
    const sig = request.headers.get("stripe-signature");

    if (!sig || !webhookSecret) {
      return NextResponse.json({ error: "Missing signature or webhook secret" }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 });
    }

    console.log(`[Stripe Webhook] Received event type: ${event.type}`);

    if (!supabaseAdmin) {
      console.warn("Supabase Admin is not configured. Webhook cannot persist data.");
      return NextResponse.json({ error: "Supabase not configured" }, { status: 500 });
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        const meta = session.metadata || {};

        if (meta.type === "token_purchase") {
          const clientId = meta.clientId;
          const tokenQty = parseInt(meta.tokenQty || "1");
          const email = meta.clientEmail || session.customer_details?.email || "";
          
          if (!clientId) {
            console.error("No client ID associated with token purchase session.");
            break;
          }

          const { data: client, error: clientErr } = await supabaseAdmin
            .from("clients")
            .select("token_balance")
            .eq("id", clientId)
            .single();

          if (clientErr || !client) {
            console.error("Failed to fetch client for token purchase:", clientErr?.message);
            break;
          }

          const newBalance = parseFloat(client.token_balance || "0") + tokenQty;

          await supabaseAdmin
            .from("clients")
            .update({ token_balance: newBalance })
            .eq("id", clientId);

          await supabaseAdmin.from("token_transactions").insert([
            {
              client_id: clientId,
              amount: tokenQty,
              type: "purchase",
              description: `Stripe Token Pack Purchase (${tokenQty} Tokens)`,
            }
          ]);

          await supabaseAdmin.from("invoices").insert([
            {
              client_id: clientId,
              amount: tokenQty * 500,
              currency: "USD",
              status: "paid",
              description: `Payment for ${tokenQty} Miracle OS Tokens`,
              paid_at: new Date().toISOString(),
              sent_at: new Date().toISOString(),
            }
          ]);

          console.log(`[Stripe Webhook] Successfully credited ${tokenQty} tokens to client ID: ${clientId}`);
          break;
        }

        const email = meta.clientEmail || session.customer_details?.email || "";
        const name = meta.clientName || session.customer_details?.name || "";
        const company = meta.company || "";
        const phone = meta.phone || "";
        const employees = meta.employees || "";
        const address = meta.address || "";
        const plan = meta.plan || "Standard";
        const billingCycle = meta.billingCycle || "Monthly";
        const price = parseFloat(meta.price || "0");
        const zonesCount = parseInt(meta.zonesCount || "0");
        const selectedZonesList = meta.selectedZonesList ? JSON.parse(meta.selectedZonesList) : [];

        if (!email) {
          console.error("No email associated with checkout session.");
          break;
        }

        console.log(`[Stripe Webhook] Processing successful checkout for email: ${email}`);

        // 1. Check if user already exists in Supabase auth
        let authId = "";
        let isNewUser = false;
        let tempPassword = "";

        const { data: authUsers, error: listError } = await supabaseAdmin.auth.admin.listUsers();
        if (listError) {
          console.error("Failed to list auth users:", listError.message);
        }

        const existingUser = authUsers?.users?.find((u) => u.email?.toLowerCase() === email.toLowerCase());

        if (existingUser) {
          authId = existingUser.id;
          console.log(`User already exists in auth.users with ID: ${authId}`);
        } else {
          isNewUser = true;
          tempPassword = Math.random().toString(36).slice(-10) + "A1!";
          const { data: newUser, error: createUserError } = await supabaseAdmin.auth.admin.createUser({
            email,
            password: tempPassword,
            email_confirm: true,
            user_metadata: { name, company, phone },
          });

          if (createUserError) {
            console.error("Failed to create new auth user:", createUserError.message);
            return NextResponse.json({ error: createUserError.message }, { status: 500 });
          }

          authId = newUser.user.id;
          console.log(`Created new auth user with ID: ${authId}`);
        }

        // 2. Create client profile if not exists
        let clientId = "";
        const { data: existingProfile } = await supabaseAdmin
          .from("clients")
          .select("id")
          .eq("auth_id", authId)
          .single();

        if (existingProfile) {
          clientId = existingProfile.id;
          // Update Stripe Customer ID
          await supabaseAdmin
            .from("clients")
            .update({ stripe_customer_id: session.customer as string })
            .eq("id", clientId);
        } else {
          const { data: newProfile, error: profileErr } = await supabaseAdmin
            .from("clients")
            .insert([
              {
                auth_id: authId,
                email,
                name,
                company,
                phone,
                employees,
                address,
                role: "client",
                stripe_customer_id: session.customer as string,
                token_balance: 0,
              },
            ])
            .select("id")
            .single();

          if (profileErr) {
            console.error("Failed to create client profile:", profileErr.message);
          } else {
            clientId = newProfile.id;
          }
        }

        // 3. Create active subscription
        const isLocal = billingCycle === "Yearly On-Premises" || billingCycle === "On-Premises";
        const nextBillingDate = new Date();
        if (isLocal) {
          nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 99);
        } else if (billingCycle === "Yearly") {
          nextBillingDate.setFullYear(nextBillingDate.getFullYear() + 1);
        } else {
          nextBillingDate.setMonth(nextBillingDate.getMonth() + 1);
        }

        const { error: subErr } = await supabaseAdmin.from("subscriptions").insert([
          {
            client_id: clientId,
            plan,
            zones: zonesCount,
            price,
            billing_cycle: billingCycle,
            status: "active",
            next_billing: nextBillingDate.toISOString().split("T")[0],
            stripe_sub_id: session.subscription as string || null,
          },
        ]);

        if (subErr) {
          console.error("Failed to create subscription:", subErr.message);
        }

        // 4. Create paid invoice record
        const invoiceId = `INV-${Date.now().toString().slice(-6)}`;
        const { error: invErr } = await supabaseAdmin.from("invoices").insert([
          {
            client_id: clientId,
            amount: price,
            currency: "USD",
            status: "paid",
            description: `Payment for Miracle OS — ${plan} (${billingCycle})`,
            paid_at: new Date().toISOString(),
            sent_at: new Date().toISOString(),
          },
        ]);

        if (invErr) {
          console.error("Failed to create invoice:", invErr.message);
        }

        // 5. Update matching CRM Lead to "Won" or "Converted"
        await supabaseAdmin
          .from("crm_leads")
          .update({ status: "Converted" })
          .eq("phone", phone);

        // 6. Generate and send PDF Invoice via Welcome Email
        try {
          const invoiceData = {
            invoiceId,
            date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
            clientName: name || "Valued Client",
            companyName: company || "Enterprise",
            clientEmail: email,
            clientPhone: phone || "N/A",
            clientAddress: address || "N/A",
            plan,
            billingCycle,
            price,
            zonesCount,
          };

          const pdfBuffer = await generateInvoicePdfBuffer(invoiceData);
          const welcomeHtml = getWelcomeEmailHtml(
            name || "Valued Client",
            plan,
            isNewUser ? tempPassword : undefined
          );

          await sendEmail({
            to: email,
            subject: "Welcome to Miracle OS — Account Provisioned",
            html: welcomeHtml,
            attachments: [
              {
                filename: `${invoiceId}.pdf`,
                content: pdfBuffer,
              },
            ],
          });
          console.log(`[Stripe Webhook] Welcome email with invoice PDF sent to ${email}`);
        } catch (emailErr) {
          console.error("Failed to generate or send welcome email with PDF invoice:", emailErr);
        }

        // 7. Notify admin via WhatsApp (logged/simulated on backend)
        console.log(`[WHATSAPP NOTIFICATION] Sending to +8801711477509: Invoice of $${price} paid by ${company} for Miracle OS — ${plan}`);
        break;
      }

      case "invoice.upcoming": {
        // Stripe triggers this event ~3 days before a subscription renews
        const session = event.data.object as any;
        const customerId = session.customer;
        
        if (customerId) {
          const { data: client } = await supabaseAdmin
            .from("clients")
            .select("id, email, name")
            .eq("stripe_customer_id", customerId)
            .single();

          if (client) {
            const renewalDate = new Date(session.next_payment_attempt * 1000).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            });
            const amount = session.amount_due / 100;
            const renewalHtml = getRenewalEmailHtml(client.name || "Client", "Cloud", amount, renewalDate);
            await sendEmail({
              to: client.email,
              subject: "Miracle OS — Subscription Renewal Notice",
              html: renewalHtml,
            });
            console.log(`[Stripe Webhook] Renewal notice sent to ${client.email}`);
          }
        }
        break;
      }

      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        console.log(`[Stripe Webhook] Subscription deleted: ${subscription.id}`);

        // Update status of subscription to 'cancelled'
        const { error: subErr } = await supabaseAdmin
          .from("subscriptions")
          .update({ status: "cancelled" })
          .eq("stripe_sub_id", subscription.id);

        if (subErr) {
          console.error("Failed to cancel subscription in DB:", subErr.message);
        }
        break;
      }

      case "invoice.payment_failed": {
        const session = event.data.object as any;
        const customerId = session.customer;

        if (customerId) {
          const { data: client } = await supabaseAdmin
            .from("clients")
            .select("id, email, name")
            .eq("stripe_customer_id", customerId)
            .single();

          if (client) {
            const failedHtml = getPaymentFailedHtml(client.name || "Client", "Cloud");
            await sendEmail({
              to: client.email,
              subject: "⚠️ Action Required: payment failed for Miracle OS",
              html: failedHtml,
            });
            console.log(`[Stripe Webhook] Payment failure warning sent to ${client.email}`);
          }
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Webhook route error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
