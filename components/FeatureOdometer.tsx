'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';

// ─── The complete 108-feature master list ────────────────────────────────────
const ALL_FEATURES: string[] = [
  // Z-LOGIN / Onboarding
  "AI Sales Executive conversational qualification funnel",
  "4-field enterprise lead capture (Name, Company, Size, Contact)",
  "Anti-anonymous security gate — no blind demo access",
  "Auto-saves leads to sovereign CRM sales_leads table",
  "OTP credential reveal after qualification gate",
  "VISITOR mode: all 24 zones accessible in read-only view",
  "Immutable login & session history ledger",
  "WhatsApp contact bridge triggered on any action attempt",
  // Z-07 Master Command Grid
  "Real-time God View of all hotel assets on a single screen",
  "33-department Signal Matrix per room card (HK, SPA, FLT, IT, MN, RS)",
  "Retina-strobe critical alarm animation for ALARM-state rooms",
  "Live yield display: total revenue across all IN-HOUSE folios",
  "Multi-city real-time clock marquee (Dhaka, Dubai, London, Sydney)",
  "CDO override: force-reset any room status from command grid",
  "WebSocket live sync: room card updates within milliseconds",
  "PULSE SYNC DATA: force-refresh all room states from database",
  // Z-05 Reservations
  "45-day scrollable Gantt Tape Chart with room-level timeline rows",
  "Click-to-book on any empty Tape Chart cell in real time",
  "VIP guest CRM lifetime-value lookup on booking",
  "Auto-calculates nightly rates, 10% service charge, 15% VAT",
  "Overstay detection with red banner on exceeded checkout dates",
  "OTA booking ingestion: external bookings auto-map into the grid",
  "WhatsApp APK distribution: send guest app link on every check-in",
  // Z-06 POS
  "Unified multi-department cart (F&B, Spa, Boutique, Fleet, Gym)",
  "Guest in-house room charge validation before checkout",
  "Automatic BOM recipe ingredient deduction per sale",
  "Real-time GAAP accounting ledger post on every transaction",
  "7-currency conversion: BDT, USD, EUR, GBP, AED, SAR, INR",
  "Offline queue: failed transactions saved locally for retry",
  "Thermal 80mm receipt printer integration via CSS @media print",
  "5-second mobile guest order polling with Web Audio chime alert",
  "VIP member 15% auto-discount on all POS purchases",
  // Z-08 Checkout
  "Unified guest billing invoice: rooms, F&B, spa, extras, deposits",
  "Split-payment: Cash, VISA, Mastercard, AMEX simultaneously",
  "Advance deposit credit auto-applied to outstanding balance",
  "Auto loyalty coin accrual: 1 coin per currency unit on checkout",
  "Guest split-bill support for group folio management",
  // Z-09 HR
  "Biometric staff dossier card grid: photo, title, department, status",
  "Staff ROI productivity score and efficiency percentage ranking",
  "Payroll ledger: hours, base salary, commission, payout trigger",
  "PUSH TO ACCOUNTS: payroll posts directly to Z-11 expense ledger",
  "Automated payslip generation with one-click PDF export",
  "Appointment & contract letter generator (Mantala Word module)",
  "In-browser rich text editor for SOP and contract drafting",
  "DUBAI 5-STAR VAULT: digital SOP and employee handbook library",
  "Auto-generated secure credentials on staff onboarding",
  "REGISTRY: surgery-level credential editor for all enterprise staff",
  // Z-10 CRM
  "Bronze to Platinum VIP tier auto-progression by lifetime spend",
  "Lifetime Value (LTV) tracking across all stays and transactions",
  "Loyalty coin campaigns: issue bonus coins for promotions",
  "Full booking history per guest: dates, rooms, folios, charges",
  "VIP status broadcast to Z-07 room card on guest arrival",
  // Z-11 Accounts
  "GAAP-compliant double-entry ledger: every zone auto-posts DR/CR",
  "P&L Revenue Vector Analysis with donut charts",
  "4-step Night Audit Wizard: Cash Count → Inventory → Discrepancy → Lock",
  "AR Aging: 0-30d, 31-60d, 61-90d, 90+d overdue buckets",
  "AP Module: vendor invoice management with authorization gates",
  "Bank Reconciliation: match statement entries against ledger",
  "Manual GL Journal Entry with Account Code and Reference",
  "AGI CoA Engine: 62 deterministic classification rules (zero hallucination)",
  "Benford Anomaly Radar: scans all debit figures vs Benford's Law",
  "90-Day Liquidity Projection: weekly inflow/outflow grouped bar chart",
  "Live Journal Stream: Bloomberg-style real-time double-entry feed",
  "Depreciation Engine: calculates and journals fixed asset depreciation",
  "FX Multi-Currency Engine: convert and post in 7 currencies",
  "Period Close Engine: snapshot lock and audit trail per period",
  // Z-12 Inventory
  "Product catalog: SKU, category, department, stock level, PAR level",
  "LOW STOCK ALERT: items below PAR flash red with reorder warning",
  "BOM recipe explosion: sell a dish, deduct all ingredients automatically",
  "Stock movement audit: every adjustment tracked with operator timestamp",
  "Flat-file JSON fallback database for offline-capable standalone POS",
  // Z-14 Media Lab
  "Drag-and-drop digital asset upload with instant preview",
  "Department-specific asset tag sorting (Spa, F&B, Boutique, Fleet)",
  "WebP-optimized asset delivery for fast page loading",
  "AI Vision auto-tagging for uploaded assets",
  // Z-16 Issue Tickets
  "Dynamic ticket logging: priority LOW / MEDIUM / HIGH / CRITICAL",
  "CRITICAL tickets trigger red retina-strobe on Z-07 room card instantly",
  "HK/MN/IT tickets flash department signal badges on room cards",
  "AGI Directive decompiler auto-creates tickets from strategic tasks",
  // Z-17 Solve Portal
  "Operative task queue: only shows assigned tickets for field teams",
  "Photo proof file uploader for verifiable task completion",
  "WebSocket broadcast: resolving ticket clears Z-07 room card alarm",
  "Field-optimized mobile layout for handheld device operations",
  // Z-18 Biometric Security
  "Security audit logs: staff name, role, IP, login/logout timestamps",
  "Only verified biometric hours count towards payroll calculations",
  "Ghost employee payroll fraud prevention via biometric verification",
  // Z-19 Policy Engine
  "Single source of truth for VAT (15%) and service charge (10%) rates",
  "Policy Lock: commits and freezes all pricing enterprise-wide",
  "Seasonal pricing calendars: peak and off-peak rate management",
  // Z-20 Synapse Nexus (War Room)
  "Neural Tree org-chart: live CEO → Director → Manager → Operative hierarchy",
  "ON-DUTY staff glow neon green in real-time org-chart",
  "WebRTC Comm-Link: multi-participant video conferencing in the OS",
  "Persistent Voice Frequencies: HK Channel, Maintenance Room, Boardroom",
  "Kanban Directives: BACKLOG → ACTIVE → REVIEW → SECURED columns",
  "AGI Arbitrator: AUTO-DECOMPILE splits directives into sub-tasks",
  "Hierarchical communication gate: skip-level messaging via Bridge Request",
  "Secure Data Chip Drop: drag-and-drop file routing with audit trail",
  // Z-21 Kernel Settings
  "Sovereign Theme Engine: Matrix Rain, Circuit Board, Neon Dots, OFF",
  "8 neon city presets: Dubai, London, New York, Saudi, Qatar, Singapore",
  "Per-page background override for zone-specific aesthetics",
  // Z-23 SRE Infrastructure
  "PM2 process health grid: uptime, CPU%, memory, restart counts",
  "Sovereign Brain Manifest: CDO approves/rejects AI knowledge rules",
  "Benford Fraud Detection Engine across all posted journal figures",
  "3D Glass Body visualization: Brain, Heart, Spine mapped to system health",
  "Live AI query audit stream with HALLUCINATION detection pipeline",
  // Z-25 Guest Marketing
  "APK distribution via WhatsApp: Android guest app link in one tap",
  "Netflix-style Miracle Cinema portal for in-room entertainment",
  "QR code table-side ordering for restaurant and pool areas",
  // Z-26 Fleet & Aviation
  "Helicopter, yacht, limousine, SUV, and golf cart asset management",
  "Guest trips auto-posted as folio charges via Z-06 POS integration",
  "Fuel expense telemetry logging per fleet dispatch",
  // Z-27 Spa & Wellness
  "Therapist commission auto-calculated per completed spa session",
  "Spa treatment BOM: supplies and oils auto-deducted from inventory",
  // Z-28 Boutiques
  "Luxury SKU catalog with markup configuration and margin analyzer",
  "PO delivery intake and receiving logs with vendor tracking",
  // Z-29 Gastronomy
  "Recipe BOM builder: live ingredient COGS auto-calculated per dish",
  "Wastage write-off log: food waste posts to COGS and inventory",
  // Z-30 PMS Portfolio
  "Multi-property portfolio management under single sovereign kernel",
  "Room BOM CAPEX builder: cost of furniture, fixtures, appliances per room",
  "Owner commission split parameter configuration",
  // Z-31 Web Builder
  "AGI Prompt-to-layout compiler: describe site in plain English",
  "DALL-E 3 AI image generation with atomic credit metering",
  "One-click FTP deploy pipeline with Apache-safe .htaccess output",
  // Z-GUEST App
  "Android thin-client guest app: real-time folio, cinema, room service",
  "Guest loyalty coin balance and VIP tier progress tracker",
  // Z-AUDIT
  "Cryptographic immutable audit trail: every DB write logged forever",
  "Export-ready compliance reports for regulatory submissions",
];

const CATEGORY_LABELS = [
  "CONTROL STATUS",
  "INTELLIGENCE LAYER",
  "MASTER LEDGER",
];

const CATEGORY_COLORS = [
  { 
    border: '#06b6d4', 
    glow: 'rgba(6,182,212,0.15)', 
    text: '#67e8f9', 
    textLight: '#0369a1', // Deep electric cyan-blue
    label: '#22d3ee',
    labelLight: '#0891b2',
    bgLight: 'linear-gradient(135deg, rgba(6,182,212,0.04) 0%, rgba(255,255,255,0.95) 100%)'
  },
  { 
    border: '#a855f7', 
    glow: 'rgba(168,85,247,0.15)', 
    text: '#d8b4fe', 
    textLight: '#6d28d9', // Deep royal violet-purple
    label: '#c084fc',
    labelLight: '#7c3aed',
    bgLight: 'linear-gradient(135deg, rgba(168,85,247,0.04) 0%, rgba(255,255,255,0.95) 100%)'
  },
  { 
    border: '#10b981', 
    glow: 'rgba(16,185,129,0.15)', 
    text: '#6ee7b7', 
    textLight: '#047857', // Deep forest emerald green
    label: '#34d399',
    labelLight: '#059669',
    bgLight: 'linear-gradient(135deg, rgba(16,185,129,0.04) 0%, rgba(255,255,255,0.95) 100%)'
  },
];

export default function FeatureOdometer({ isLight = false }: { isLight?: boolean }) {
  // 3 independent rotating indices
  const [indices, setIndices] = useState([0, 37, 73]);
  const [flipping, setFlipping] = useState([false, false, false]);
  const timers = useRef<NodeJS.Timeout[]>([]);

  const flip = useCallback((col: number) => {
    setFlipping((prev) => {
      const next = [...prev];
      next[col] = true;
      return next;
    });
    setTimeout(() => {
      setIndices((prev) => {
        const next = [...prev];
        next[col] = (next[col] + 1) % ALL_FEATURES.length;
        return next;
      });
      setFlipping((prev) => {
        const next = [...prev];
        next[col] = false;
        return next;
      });
    }, 350);
  }, []);

  useEffect(() => {
    // Stagger: col0 every 3.8s, col1 every 4.5s, col2 every 5.1s
    const intervals = [3800, 4500, 5100];
    timers.current = intervals.map((ms, col) =>
      setInterval(() => flip(col), ms)
    );
    return () => timers.current.forEach(clearInterval);
  }, [flip]);

  return (
    <div className="grid grid-cols-1 @sm:grid-cols-3 gap-4 w-full">
      {CATEGORY_LABELS.map((label, col) => {
        const color = CATEGORY_COLORS[col];
        const feat = ALL_FEATURES[indices[col]];
        const isFlipping = flipping[col];
        return (
          <div
            key={col}
            className="relative rounded-2xl p-5 flex flex-col gap-3 overflow-hidden transition-all duration-500"
            style={{
              border: `1px solid ${isLight ? color.border + '30' : color.border + '40'}`,
              background: isLight ? color.bgLight : `linear-gradient(135deg, ${color.glow}, rgba(0,0,0,0.8))`,
              boxShadow: isLight 
                ? `0 12px 30px -10px ${color.border}25, 0 4px 12px rgba(15,23,42,0.02), inset 0 1px 0 rgba(255,255,255,0.6)`
                : `0 0 24px ${color.glow}, inset 0 1px 0 ${color.border}20`,
            }}
          >
            {/* Top glow bar */}
            <div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: `linear-gradient(90deg, transparent, ${color.border}, transparent)` }}
            />

            {/* Label */}
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: isLight ? color.labelLight : color.label }}
              />
              <span
                className="text-[9px] font-orbitron font-bold uppercase tracking-[0.2em]"
                style={{ color: isLight ? color.labelLight : color.label }}
              >
                {label}
              </span>
            </div>

            {/* Feature text with flip animation */}
            <div
              className="min-h-[3.5rem] flex items-center"
              style={{
                transition: 'opacity 0.35s ease, transform 0.35s ease',
                opacity: isFlipping ? 0 : 1,
                transform: isFlipping ? 'translateY(-8px)' : 'translateY(0)',
              }}
            >
              <p
                className="text-sm font-sans font-medium leading-snug"
                style={{ color: isLight ? color.textLight : color.text }}
              >
                {feat}
              </p>
            </div>

            {/* Counter strip */}
            <div className="flex items-center justify-between">
              <div
                className="flex items-center gap-1.5"
                style={{ color: isLight ? `${color.labelLight}60` : `${color.label}80` }}
              >
                {[0, 1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: dot === (indices[col] % 5) ? '14px' : '4px',
                      height: '4px',
                      background: dot === (indices[col] % 5) 
                        ? (isLight ? color.labelLight : color.label) 
                        : (isLight ? `${color.labelLight}20` : `${color.label}30`),
                    }}
                  />
                ))}
              </div>
              <span
                className="text-[9px] font-orbitron font-bold tabular-nums"
                style={{ color: isLight ? `${color.labelLight}50` : `${color.label}60` }}
              >
                {String(indices[col] + 1).padStart(3, '0')} / {ALL_FEATURES.length}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
