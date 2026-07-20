import { NextRequest, NextResponse } from "next/server";
import {
  sendEmail,
  getWelcomeEmailHtml,
  getRenewalEmailHtml,
  getPaymentFailedHtml,
  getLowTokenHtml,
  getAdminLeadHtml,
} from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      trigger,
      email,
      name,
      plan,
      price,
      date,
      balance,
      tempPassword,
      lead,
    } = body;

    if (!trigger) {
      return NextResponse.json({ error: "Missing trigger type." }, { status: 400 });
    }

    let to = email || "admin@vigilantitsolution.com";
    let subject = "";
    let html = "";

    switch (trigger) {
      case "welcome":
        subject = "Welcome to Miracle OS — Account Provisioned";
        html = getWelcomeEmailHtml(name || "Valued Client", plan || "Standard Plan", tempPassword);
        break;

      case "renewal":
        subject = `Miracle OS — Subscription Renewal Notice`;
        html = getRenewalEmailHtml(name || "Client", plan || "Sovereign Node", price || 0, date || "next billing cycle");
        break;

      case "failed":
        subject = "⚠️ Action Required: payment failed for Miracle OS";
        html = getPaymentFailedHtml(name || "Client", plan || "Sovereign Node");
        break;

      case "low_token":
        subject = "⚠️ Action Required: your token balance is running low";
        html = getLowTokenHtml(name || "Client", balance || 0);
        break;

      case "lead":
        to = "admin@vigilantitsolution.com";
        subject = "🔔 New Enterprise Lead Qualified — CRM Alert";
        html = getAdminLeadHtml(lead || {});
        break;

      default:
        return NextResponse.json({ error: "Invalid trigger type." }, { status: 400 });
    }

    if (!to) {
      return NextResponse.json({ error: "No recipient email provided." }, { status: 400 });
    }

    console.log(`[Email API] Triggering ${trigger} email to ${to}`);
    const result = await sendEmail({ to, subject, html });

    if (result.success) {
      return NextResponse.json({ success: true, messageId: result.messageId });
    } else {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
  } catch (error: any) {
    console.error("Email API Route Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during email dispatch." },
      { status: 500 }
    );
  }
}
