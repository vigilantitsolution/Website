import { NextRequest, NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/supabase";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      plan,
      billingCycle,
      price,
      zonesCount,
      selectedZonesList = [],
      clientEmail,
      name,
      company,
      phone,
      employees,
      address,
    } = body;

    if (!price || isNaN(price) || price <= 0) {
      return NextResponse.json({ error: "Invalid price calculation." }, { status: 400 });
    }

    const stripeSecretKey = await getStripeSecretKey();
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: "Stripe gateway is not configured by the administrator yet." },
        { status: 400 }
      );
    }

    // Initialize Stripe client
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-01-27.acacia" as any, // use compatible API version
    });

    const origin = request.headers.get("origin") || "https://www.vigilantitsolution.com";
    const isLocal = billingCycle === "Yearly On-Premises" || billingCycle === "On-Premises";
    const mode = isLocal ? "payment" : "subscription";

    // Build the checkout session metadata
    const metadata = {
      clientEmail: clientEmail || "",
      clientName: name || "",
      company: company || "",
      phone: phone || "",
      employees: employees || "",
      address: address || "",
      plan: plan || "Standard",
      billingCycle: billingCycle || "Monthly",
      price: price.toString(),
      zonesCount: zonesCount?.toString() || "0",
      selectedZonesList: JSON.stringify(selectedZonesList).substring(0, 500), // Stripe limit is 500 chars per value
    };

    const description = isLocal
      ? `Miracle OS — Sovereign License Handover & On-Premises Install. Selected Zones: ${zonesCount}.`
      : `Miracle OS — ${plan} Cloud Subscription. Selected Zones: ${zonesCount}.`;

    // Create checkout session options
    const sessionOptions: Stripe.Checkout.SessionCreateParams = {
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Miracle OS — ${plan} Plan`,
              description: description,
            },
            unit_amount: Math.round(price * 100), // in cents
            ...(mode === "subscription" && {
              recurring: {
                interval: billingCycle === "Yearly" ? "year" : "month",
              },
            }),
          },
          quantity: 1,
        },
      ],
      mode: mode,
      metadata: metadata,
      success_url: `${origin}/?payment_success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?payment_cancelled=true`,
      ...(clientEmail && { customer_email: clientEmail }),
    };

    const session = await stripe.checkout.sessions.create(sessionOptions);

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Stripe Checkout Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during payment checkout." },
      { status: 500 }
    );
  }
}
