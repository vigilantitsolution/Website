import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { generateInvoicePdfBuffer } from "@/lib/invoice";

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
    const invoiceId = searchParams.get("invoiceId");

    if (!invoiceId) {
      return NextResponse.json({ error: "Missing invoice ID." }, { status: 400 });
    }

    // 1. Fetch invoice record
    const { data: invoice, error: invErr } = await supabaseAdmin
      .from("invoices")
      .select("*")
      .eq("id", invoiceId)
      .single();

    if (invErr || !invoice) {
      return NextResponse.json({ error: "Invoice not found." }, { status: 404 });
    }

    // 2. Fetch client profile
    const { data: client, error: clientErr } = await supabaseAdmin
      .from("clients")
      .select("*")
      .eq("id", invoice.client_id)
      .single();

    if (clientErr || !client) {
      return NextResponse.json({ error: "Client profile not found." }, { status: 404 });
    }

    // 3. Fetch client's subscription details to populate invoice fields
    const { data: subscription } = await supabaseAdmin
      .from("subscriptions")
      .select("*")
      .eq("client_id", invoice.client_id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single();

    const invoiceData = {
      invoiceId: invoice.id.substring(0, 8).toUpperCase(),
      date: new Date(invoice.created_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
      clientName: client.name || "Valued Client",
      companyName: client.company || "Enterprise",
      clientEmail: client.email,
      clientPhone: client.phone || "N/A",
      clientAddress: client.address || "N/A",
      plan: subscription?.plan || "Cloud",
      billingCycle: subscription?.billing_cycle || "Monthly",
      price: parseFloat(invoice.amount),
      zonesCount: subscription?.zones || 0,
    };

    // 4. Compile React-PDF document buffer
    const pdfBuffer = await generateInvoicePdfBuffer(invoiceData);

    // 5. Send application/pdf response
    return new NextResponse(new Uint8Array(pdfBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Invoice-${invoiceData.invoiceId}.pdf"`,
      },
    });
  } catch (error: any) {
    console.error("PDF Invoice Download Error:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error during invoice compilation." },
      { status: 500 }
    );
  }
}
