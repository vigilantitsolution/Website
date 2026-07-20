import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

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

    const { searchParams } = new URL(request.url);
    const clientId = searchParams.get("clientId");

    if (!clientId) {
      return NextResponse.json({ error: "Missing Client ID parameter." }, { status: 400 });
    }

    // 1. Fetch current balance
    const { data: client, error: clientErr } = await supabaseAdmin
      .from("clients")
      .select("token_balance")
      .eq("id", clientId)
      .single();

    if (clientErr || !client) {
      return NextResponse.json({ error: "Client profile not found." }, { status: 400 });
    }

    // 2. Fetch history
    const { data: history, error: historyErr } = await supabaseAdmin
      .from("token_transactions")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at", { ascending: false });

    if (historyErr) {
      console.error("Failed to fetch token history:", historyErr.message);
    }

    return NextResponse.json({
      balance: parseFloat(client.token_balance || "0"),
      history: history || [],
    });
  } catch (error: any) {
    console.error("Token Balance Fetch Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during token query." },
      { status: 500 }
    );
  }
}
