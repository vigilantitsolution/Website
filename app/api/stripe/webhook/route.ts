import { NextResponse } from "next/server";
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
});

// Supabase admin client (service role — server only)
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: Request) {
  const body      = await req.text();
  const signature = req.headers.get("stripe-signature") ?? "";

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (err: any) {
    console.error("[Stripe Webhook] Signature verification failed:", err.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const meta    = session.metadata ?? {};

    console.log("[Stripe] Payment complete:", meta.invoice_ref);

    // ── Write to Supabase payment_orders table ──────────────────────────────
    try {
      await supabase.from("payment_orders").upsert({
        invoice_ref:    meta.invoice_ref,
        customer_name:  meta.customer_name,
        company:        meta.company,
        phone:          meta.phone,
        email:          session.customer_details?.email,
        amount_usd:     (session.amount_total ?? 0) / 100,
        currency:       session.currency?.toUpperCase() ?? "USD",
        zones_count:    parseInt(meta.zones_count ?? "0"),
        deployment:     meta.deployment,
        stripe_session: session.id,
        order_summary:  meta.order_summary,
        status:         "PAID",
        paid_at:        new Date().toISOString(),
      }, { onConflict: "invoice_ref" });

      console.log("[Stripe] Order logged to Supabase:", meta.invoice_ref);
    } catch (dbErr: any) {
      // Non-fatal — don't fail the webhook
      console.error("[Stripe] Supabase write error:", dbErr.message);
    }

    // ── Notify via WhatsApp (optional — fire-and-forget) ───────────────────
    // In production: trigger a WhatsApp API call here
  }

  return NextResponse.json({ received: true });
}
