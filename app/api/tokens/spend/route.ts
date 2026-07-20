import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { sendEmail, getLowTokenHtml } from "@/lib/email";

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
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    const body = await request.json();
    const { clientId, amount, description } = body;

    const spendAmount = parseFloat(amount);
    if (!clientId || isNaN(spendAmount) || spendAmount <= 0) {
      return NextResponse.json({ error: "Invalid client ID or spend amount." }, { status: 400 });
    }

    // 1. Fetch current balance
    const { data: client, error: clientErr } = await supabaseAdmin
      .from("clients")
      .select("token_balance, email, name")
      .eq("id", clientId)
      .single();

    if (clientErr || !client) {
      return NextResponse.json({ error: "Client profile not found." }, { status: 400 });
    }

    const currentBalance = parseFloat(client.token_balance || "0");
    if (currentBalance < spendAmount) {
      return NextResponse.json(
        { error: `Insufficient tokens. Current balance: ${currentBalance}. Required: ${spendAmount}.` },
        { status: 400 }
      );
    }

    const newBalance = currentBalance - spendAmount;

    // 2. Perform transaction in database
    const { error: updateErr } = await supabaseAdmin
      .from("clients")
      .update({ token_balance: newBalance })
      .eq("id", clientId);

    if (updateErr) {
      return NextResponse.json({ error: updateErr.message }, { status: 500 });
    }

    // Log the transaction
    await supabaseAdmin.from("token_transactions").insert([
      {
        client_id: clientId,
        amount: spendAmount,
        type: "spend",
        description: description || "Token spend transaction",
      },
    ]);

    // 3. Trigger Low Token Alert email if new balance is below 1 token
    if (newBalance < 1.0) {
      try {
        const lowTokenHtml = getLowTokenHtml(client.name || "Client", newBalance);
        await sendEmail({
          to: client.email,
          subject: "⚠️ Action Required: your token balance is running low",
          html: lowTokenHtml,
        });
        console.log(`[Token API] Low token alert sent to ${client.email}. Balance: ${newBalance}`);
      } catch (emailErr) {
        console.warn("Failed to send low token warning email:", emailErr);
      }
    }

    return NextResponse.json({ success: true, balance: newBalance });
  } catch (error: any) {
    console.error("Token Spend Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during token deduction." },
      { status: 500 }
    );
  }
}
