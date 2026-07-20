import { NextResponse } from "next/server";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      grandTotal,      // integer USD cents — e.g. 450000 = $4,500
      invoiceRef,      // VIS-PO-2026-xxxxx
      customerName,
      customerEmail,
      customerCompany,
      customerPhone,
      deploymentType,  // 'cloud' | 'local'
      zonesCount,
      orderSummary,    // plain text for Stripe metadata
    } = body;

    // Validate minimum amount ($1 USD = 100 cents)
    if (!grandTotal || grandTotal < 100) {
      return NextResponse.json(
        { error: "Invalid order total. Minimum order is $1 USD." },
        { status: 400 }
      );
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3004";

    // Create or retrieve Stripe customer
    let customer: Stripe.Customer;
    const existingCustomers = await stripe.customers.list({
      email: customerEmail,
      limit: 1,
    });

    if (existingCustomers.data.length > 0) {
      customer = existingCustomers.data[0];
    } else {
      customer = await stripe.customers.create({
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
        metadata: { company: customerCompany },
      });
    }

    // Create Stripe Checkout Session
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: Math.round(grandTotal * 100), // convert to cents
            product_data: {
              name: `Miracle OS Enterprise License — ${invoiceRef}`,
              description: `${zonesCount} Sovereign Zone(s) · ${
                deploymentType === "cloud" ? "Cloud SaaS" : "On-Premises"
              } Deployment · Vigilant IT Solution`,
              images: [
                "https://www.vigilantitsolution.com/logo.png",
              ],
              metadata: {
                invoice_ref: invoiceRef,
                zones_count: String(zonesCount),
                deployment: deploymentType,
              },
            },
          },
        },
      ],
      customer_update: { address: "auto" },
      billing_address_collection: "required",
      success_url: `${siteUrl}/payment/success?session_id={CHECKOUT_SESSION_ID}&ref=${invoiceRef}`,
      cancel_url:  `${siteUrl}/payment/cancel?ref=${invoiceRef}`,
      metadata: {
        invoice_ref:    invoiceRef,
        customer_name:  customerName,
        company:        customerCompany,
        phone:          customerPhone,
        zones_count:    String(zonesCount),
        deployment:     deploymentType,
        order_summary:  orderSummary?.slice(0, 499) ?? "",
      },
      // 50% deposit option: capture full amount, note on invoice
      payment_intent_data: {
        description: `Miracle OS License — ${invoiceRef} — ${customerCompany}`,
        metadata: {
          invoice_ref:   invoiceRef,
          customer_name: customerName,
        },
      },
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err: any) {
    console.error("[Stripe Checkout Error]", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
