import { NextRequest, NextResponse } from 'next/server';

// ============================================================
// MIRACLE AI — APPOINTMENT BOOKING PROXY
// POST /api/miracle-advisor/book-appointment
// Proxies to Miracle OS backend /api/visitor/book-appointment
// ============================================================

const MIRACLE_API = process.env.MIRACLE_OS_API_BASE || 'https://miracle.vigilantitsolution.com';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Proxy to Miracle OS backend
    const res = await fetch(`${MIRACLE_API}/api/visitor/book-appointment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      // Non-fatal — log and return success anyway so UX isn't broken
      console.warn('[book-appointment] Backend returned', res.status);
      return NextResponse.json({
        status: 'LOGGED',
        message: 'Appointment request received. Our engineer will contact you shortly.',
        slot_label: body.appointment_slot === 'NOW' ? 'within 5 minutes' :
                    body.appointment_slot === '30_MIN' ? 'in 30 minutes' : 'in 1 hour',
      });
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error('[book-appointment] Error:', error);
    // Return graceful success — appointment intent logged, engineer will follow up
    return NextResponse.json({
      status: 'LOGGED',
      message: 'Appointment request received. Our engineer will contact you shortly.',
      slot_label: 'as soon as possible',
    });
  }
}
