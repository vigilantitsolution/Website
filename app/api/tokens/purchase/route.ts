import { NextRequest, NextResponse } from "next/server";
import { getStripeSecretKey } from "@/lib/supabase";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { clientId, clientEmail, qty = 1 } = body;

    if (!clientId) {
      return NextResponse.json({ error: "Missing Client ID." }, { status: 400 });
    }

    const stripeSecretKey = await getStripeSecretKey();
    if (!stripeSecretKey) {
      return NextResponse.json(
        { error: "Stripe gateway is not configured by the administrator." },
        { status: 400 }
      );
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: "2025-01-27.acacia" as any,
    });

    const origin = request.headers.get("origin") || "https://www.vigilantitsolution.com";
    const tokenPrice = 500; // 1 Token = $500 USD

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Miracle OS Upgrade Token Pack",
              description: `Pre-purchased custom development & priority support upgrade tokens (${qty} Token).`,
            },
            unit_amount: tokenPrice * 100 * qty, // in cents
          },
          quantity: 1,
        },
      ],
      mode: "payment",
      metadata: {
        type: "token_purchase",
        clientId: clientId,
        clientEmail: clientEmail || "",
        tokenQty: qty.toString(),
      },
      success_url: `${origin}/?token_success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?token_cancelled=true`,
      ...(clientEmail && { customer_email: clientEmail }),
    });

    return NextResponse.json({ url: session.url });
  } catch (error: any) {
    console.error("Token Purchase Checkout Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during token purchase." },
      { status: 500 }
    );
  }
}
