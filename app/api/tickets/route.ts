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
      return NextResponse.json({ error: "Missing Client ID." }, { status: 400 });
    }

    const { data: tickets, error: ticketErr } = await supabaseAdmin
      .from("support_tickets")
      .select("*")
      .eq("client_id", clientId)
      .order("created_at", { ascending: false });

    if (ticketErr) {
      return NextResponse.json({ error: ticketErr.message }, { status: 500 });
    }

    return NextResponse.json({ tickets: tickets || [] });
  } catch (error: any) {
    console.error("Support Tickets Fetch Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!supabaseAdmin) {
      return NextResponse.json({ error: "Supabase not configured." }, { status: 500 });
    }

    const body = await request.json();
    const { clientId, subject, description, priority = "Medium" } = body;

    if (!clientId || !subject || !description) {
      return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
    }

    const { data: ticket, error: ticketErr } = await supabaseAdmin
      .from("support_tickets")
      .insert([
        {
          client_id: clientId,
          subject,
          description,
          priority,
          status: "Open",
        },
      ])
      .select("*")
      .single();

    if (ticketErr) {
      return NextResponse.json({ error: ticketErr.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, ticket });
  } catch (error: any) {
    console.error("Support Ticket Submission Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
