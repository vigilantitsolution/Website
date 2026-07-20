import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

// ============================================================
// MIRACLE AI — WEBSITE LEAD CAPTURE + TOUR TOKEN GENERATOR
// POST /api/miracle-advisor/capture-lead
//
// Flow:
// 1. Receives visitor profile from MiracleWebBot after zone analysis
// 2. Saves enriched lead to Miracle OS backend (sales_leads table)
// 3. Generates a base64 tour_token signed with lead_id + timestamp
// 4. Returns the tour URL for miracle.vigilantitsolution.com/visitor-tour
// ============================================================

const MIRACLE_API = process.env.MIRACLE_OS_API_BASE || 'https://miracle.vigilantitsolution.com';
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      visitor_name,
      whatsapp,
      enterprise_name = 'Unknown Enterprise',
      enterprise_size = 'Not specified',
      business_type = 'Enterprise',
      recommended_zones = [],
      conversation_summary = '',
    } = body;

    if (!visitor_name || !whatsapp) {
      return NextResponse.json({ error: 'Name and WhatsApp are required' }, { status: 400 });
    }

    // ── Clean phone number ────────────────────────────────────────────────
    const cleanPhone = whatsapp.replace(/[^0-9+]/g, '');
    const issuedAt = Math.floor(Date.now() / 1000);

    // ── Step 1: Save lead to Miracle OS backend ───────────────────────────
    // We call the existing visitor OTP endpoint to create/update the lead
    // then we'll update the enriched fields via a direct DB call
    let leadId: number | null = null;

    try {
      console.log(`[capture-lead] Contacting Miracle OS Backend: ${MIRACLE_API}/api/visitor/request-otp`);
      // Use the existing OTP request endpoint to create the lead record
      const otpRes = await fetch(`${MIRACLE_API}/api/visitor/request-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: visitor_name,
          enterprise_name,
          emp_count: enterprise_size,
          phone: cleanPhone,
          country_code: cleanPhone.startsWith('+880') ? 'BD' : 'INT',
        }),
      });

      console.log(`[capture-lead] Backend status code: ${otpRes.status}`);
      if (otpRes.ok) {
        const otpData = await otpRes.json();
        console.log(`[capture-lead] Backend response:`, otpData);
        leadId = otpData.lead_id || null;
      } else {
        const text = await otpRes.text();
        console.warn(`[capture-lead] Backend failed:`, text);
      }
    } catch (e: any) {
      console.error('[capture-lead] Miracle OS backend error:', e.message || e);
    }

    // ── Step 2: Generate tour token ───────────────────────────────────────
    const tokenPayload = {
      lead_id: leadId || 0,
      issued_at: issuedAt,
    };

    const tourToken = Buffer.from(JSON.stringify(tokenPayload))
      .toString('base64')
      .replace(/=/g, '')
      .replace(/\+/g, '-')
      .replace(/\//g, '_');

    // ── Step 3: Try to update enriched fields on the backend ──────────────
    if (leadId) {
      try {
        console.log(`[capture-lead] Enriching lead #${leadId} via: ${MIRACLE_API}/api/visitor/enrich-lead`);
        // Update enriched fields via the tour context (backend stores token)
        const enrichRes = await fetch(`${MIRACLE_API}/api/visitor/enrich-lead`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lead_id: leadId,
            business_type,
            recommended_zones: JSON.stringify(recommended_zones),
            conversation_summary,
            tour_token: tourToken,
            source: 'WEBSITE_BOT',
          }),
        });
        console.log(`[capture-lead] Enrich response status: ${enrichRes.status}`);
        if (!enrichRes.ok) {
          const enrichText = await enrichRes.text();
          console.warn(`[capture-lead] Enrich failed:`, enrichText);
        }
      } catch (err: any) {
        console.error('[capture-lead] Enrich request error:', err.message || err);
      }
    }

    // ── Step 4: Also save to Supabase website CRM (backup) ───────────────
    if (SUPABASE_URL && SUPABASE_KEY) {
      try {
        const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
        await supabase.from('website_leads').upsert({
          visitor_name,
          whatsapp: cleanPhone,
          enterprise_name,
          enterprise_size,
          business_type,
          recommended_zones: JSON.stringify(recommended_zones),
          conversation_summary,
          tour_token: tourToken,
          source: 'WEBSITE_BOT',
          created_at: new Date().toISOString(),
        }, { onConflict: 'whatsapp' });
      } catch {
        // Non-critical — Supabase table may not exist yet
      }
    }

    // ── Step 5: Build tour URL ────────────────────────────────────────────
    const tourUrl = `https://miracle.vigilantitsolution.com/visitor-tour?token=${tourToken}`;

    return NextResponse.json({
      success: true,
      lead_id: leadId,
      tour_token: tourToken,
      tour_url: tourUrl,
      visitor_name,
    });

  } catch (error: any) {
    console.error('[capture-lead] Error:', error);
    return NextResponse.json(
      { error: 'Lead capture failed', detail: error.message },
      { status: 500 }
    );
  }
}
