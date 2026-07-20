import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendEmail } from "@/lib/email";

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

export async function GET(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    // 1. Fetch subscriptions
    const { data: subscriptions, error: subErr } = await supabaseAdmin
      .from("subscriptions")
      .select("*, clients(email, name, company, phone)");

    if (subErr) {
      return NextResponse.json({ error: subErr.message }, { status: 500 });
    }

    // 2. Fetch CRM leads
    const { data: leads, error: leadErr } = await supabaseAdmin
      .from("crm_leads")
      .select("*")
      .order("created_at", { ascending: false });

    if (leadErr) {
      return NextResponse.json({ error: leadErr.message }, { status: 500 });
    }

    // 3. Fetch Invoices
    const { data: invoices, error: invErr } = await supabaseAdmin
      .from("invoices")
      .select("*, clients(name, company)")
      .order("created_at", { ascending: false });

    if (invErr) {
      return NextResponse.json({ error: invErr.message }, { status: 500 });
    }

    // 4. Compute MRR / ARR / Churn
    let activeUsers = 0;
    let mrr = 0;
    let churnCount = 0;
    const totalClients = subscriptions?.length || 0;

    subscriptions?.forEach((sub: any) => {
      if (sub.status === "active") {
        activeUsers++;
        const price = parseFloat(sub.price || "0");
        const cycle = sub.billing_cycle || "Monthly";

        if (cycle === "Monthly") {
          mrr += price;
        } else if (cycle === "Yearly") {
          mrr += price / 12;
        }
      } else if (sub.status === "cancelled") {
        churnCount++;
      }
    });

    const arr = mrr * 12;
    const churnRate = totalClients > 0 ? (churnCount / totalClients) * 100 : 0;

    return NextResponse.json({
      subscriptions: subscriptions || [],
      leads: leads || [],
      invoices: invoices || [],
      analytics: {
        mrr,
        arr,
        churnRate,
        activeUsers,
      },
    });
  } catch (error: any) {
    console.error("Admin Fetch Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    const body = await request.json();
    const { action, subscriptionId, status, leadId, leadStatus, invoice } = body;

    // Toggle subscription status
    if (action === "toggle_subscription") {
      if (!subscriptionId || !status) {
        return NextResponse.json({ error: "Missing subscriptionId or status." }, { status: 400 });
      }

      const { error } = await supabaseAdmin
        .from("subscriptions")
        .update({ status })
        .eq("id", subscriptionId);

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    // Update lead status
    if (action === "update_lead") {
      if (!leadId || !leadStatus) {
        return NextResponse.json({ error: "Missing leadId or status." }, { status: 400 });
      }

      const { error } = await supabaseAdmin
        .from("crm_leads")
        .update({ status: leadStatus })
        .eq("id", leadId);

      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ success: true });
    }

    // Generate manual invoice
    if (action === "manual_invoice") {
      const { clientEmail, amount, description } = invoice || {};
      if (!clientEmail || !amount) {
        return NextResponse.json({ error: "Missing clientEmail or amount." }, { status: 400 });
      }

      // Find client profile
      const { data: client } = await supabaseAdmin
        .from("clients")
        .select("id, name")
        .eq("email", clientEmail)
        .single();

      if (!client) {
        return NextResponse.json({ error: "No client profile found for that email address." }, { status: 404 });
      }

      // Create pending invoice record
      const { data: newInv, error: invErr } = await supabaseAdmin
        .from("invoices")
        .insert([
          {
            client_id: client.id,
            amount: parseFloat(amount),
            currency: "USD",
            status: "pending",
            description: description || "Manual Invoice",
          },
        ])
        .select("*")
        .single();

      if (invErr) return NextResponse.json({ error: invErr.message }, { status: 500 });

      // Send payment invoice email notification
      const invoiceUrl = `https://www.vigilantitsolution.com/?pay_invoice=true&invoiceId=${newInv.id}`;
      const emailHtml = `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 12px; background-color: #ffffff; color: #1a1a1a;">
          <h2 style="color: #10b981; font-size: 24px; font-weight: bold; border-bottom: 2px solid #f4f4f5; padding-bottom: 15px;">Invoice Outstanding</h2>
          <p>Hello <strong>${client.name || "Client"}</strong>,</p>
          <p>An invoice has been generated manually for your account:</p>
          <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 15px; margin: 20px 0;">
            <strong>Description:</strong> ${description || "Manual Invoice"}<br/>
            <strong>Amount Due:</strong> $${parseFloat(amount).toLocaleString()} USD
          </div>
          <p>Please log in to your Client Portal to clear this balance or click the secure payment link below:</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${invoiceUrl}" style="background-color: #10b981; color: #ffffff; text-decoration: none; padding: 12px 24px; border-radius: 8px; font-weight: bold; font-size: 14px; display: inline-block;">Pay Invoice Now</a>
          </div>
          <hr style="border: 0; border-top: 1px solid #eaeaea; margin: 30px 0;" />
          <p style="color: #94a3b8; font-size: 11px; text-align: center;">Vigilant IT Solution Ltd © 2026. All rights reserved.</p>
        </div>
      `;

      await sendEmail({
        to: clientEmail,
        subject: "Invoice Outstanding — Vigilant IT Solution Ltd",
        html: emailHtml,
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Invalid action." }, { status: 400 });
  } catch (error: any) {
    console.error("Admin Action Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
