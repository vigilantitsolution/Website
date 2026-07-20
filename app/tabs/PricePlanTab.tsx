'use client';
import React, { useState, useRef, useEffect } from 'react';
import {
  Check, X, Minus, Plus, CreditCard, FileText, Building2, Phone, Mail,
  MapPin, Users, ShieldCheck, AlertCircle, CheckCircle2, Receipt, Send,
  Zap, LayoutGrid, TrendingUp, ChevronDown, ChevronUp, Package, Loader2,
  Stethoscope, ShoppingCart, Server, Clock, HeadphonesIcon, Star,
  ScrollText, ChevronRight, Lock, Globe
} from 'lucide-react';
import EnterprisePlanBuilder from '../../components/EnterprisePlanBuilder';
import { HMS_ZONES_DATA } from '../../lib/hmsZonesData';
import { POS_ZONES_DATA } from '../../lib/posZonesData';

const VAT_RATE = 0.20;

// ═══════════════════════════════════════════════════════════════════
// CARD BRAND ICONS (inline SVG — no external deps)
// ═══════════════════════════════════════════════════════════════════
function CardBrandIcons() {
  return (
    <div className="flex items-center gap-2">
      {/* Visa */}
      <div className="h-7 px-2.5 flex items-center justify-center rounded-md" style={{ background: '#1A1F71' }}>
        <svg viewBox="0 0 50 16" width="36" height="12" aria-label="Visa">
          <text x="0" y="13" fontFamily="Arial, sans-serif" fontWeight="bold" fontStyle="italic" fontSize="14" fill="white" letterSpacing="0">VISA</text>
        </svg>
      </div>
      {/* Mastercard */}
      <div className="h-7 w-11 flex items-center justify-center rounded-md" style={{ background: '#1a1a1a', border: '1px solid rgba(255,255,255,0.12)' }}>
        <svg viewBox="0 0 38 24" width="32" height="20" aria-label="Mastercard">
          <circle cx="13" cy="12" r="9" fill="#EB001B" />
          <circle cx="25" cy="12" r="9" fill="#F79E1B" />
          <path d="M19 5.5a9 9 0 0 1 0 13A9 9 0 0 1 19 5.5z" fill="#FF5F00" />
        </svg>
      </div>
      {/* Amex */}
      <div className="h-7 px-2 flex items-center justify-center rounded-md" style={{ background: '#2E77BC' }}>
        <svg viewBox="0 0 50 16" width="32" height="11" aria-label="American Express">
          <text x="0" y="12" fontFamily="Arial, sans-serif" fontWeight="900" fontSize="11" fill="white" letterSpacing="1">AMEX</text>
        </svg>
      </div>
      {/* Discover */}
      <div className="h-7 px-2 flex items-center justify-center rounded-md" style={{ background: '#fff' }}>
        <svg viewBox="0 0 60 20" width="42" height="14" aria-label="Discover">
          <text x="0" y="14" fontFamily="Arial, sans-serif" fontWeight="bold" fontSize="11" fill="#231F20">Discover</text>
          <circle cx="54" cy="10" r="7" fill="#F76F20" />
        </svg>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// TERMS & CONDITIONS MODAL
// ═══════════════════════════════════════════════════════════════════
function TermsModal({ onAccept, onClose }: { onAccept: () => void; onClose: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const atBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 50;
    if (atBottom) setScrolled(true);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}>
      <div className="relative w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl overflow-hidden"
        style={{ border: '1px solid rgba(0,242,255,0.2)', background: '#060c14' }}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b"
          style={{ borderColor: 'rgba(255,255,255,0.06)', background: 'rgba(0,242,255,0.04)' }}>
          <div className="flex items-center gap-3">
            <ScrollText className="w-5 h-5 text-cyan-400" />
            <span className="font-orbitron font-bold text-white text-sm uppercase tracking-widest">Terms & Conditions</span>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
        </div>
        {/* Scrollable Content */}
        <div ref={scrollRef} onScroll={handleScroll} className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-xs text-gray-400 leading-relaxed">
          <p className="text-[10px] text-gray-500 font-mono">Last updated: June 2026 — Vigilant IT Solution, Bangladesh</p>

          {[
            {
              title: '1. Service Agreement',
              body: `By purchasing any Miracle product (Miracle OS, Miracle HMS, or Miracle POS), you ("Client") enter into a binding service agreement with Vigilant IT Solution ("Provider"). The Provider will deliver software licensing, VPS provisioning, installation, configuration, and ongoing support as described in your order. The exact modules, zones, and features purchased are documented in your invoice (the "Order"). The Provider reserves the right to refuse service to any party that violates these terms or applicable law.`
            },
            {
              title: '2. Deployment SLA — What You Can Expect',
              body: `Following confirmed payment: (a) Client Portal Access — within 24 business hours, you will receive login credentials to your personal Client Command Center on vigilantitsolution.com, where you can track deployment progress, submit requests, and communicate with our engineering team. (b) Dedicated VPS Provisioning — within 48 business hours, your dedicated Hetzner VPS server will be provisioned, secured with SSL, and configured with your custom domain. (c) Software Installation — within 3–7 business days, your licensed modules will be installed, configured, and seeded with your initial data. (d) Go-Live Handover — within 7–14 business days, a full staff training session and admin walkthrough will be conducted. SLA timelines assume prompt cooperation from the Client in providing domain access, staff information, and content. Delays caused by the Client do not extend Provider's SLA clock.`
            },
            {
              title: '3. Subscription & Billing Terms',
              body: `Cloud SaaS subscriptions are billed in advance for the selected billing period (monthly, 6-month, or annual). Subscriptions auto-renew unless cancelled with 30 days written notice via the Client Portal or email to support@vigilantitsolution.com. One-time (on-premises) licenses are perpetual for the version purchased; future major version upgrades may require a separate purchase. Prices are in USD and exclusive of local taxes unless otherwise stated. The Provider reserves the right to adjust pricing with 60 days notice for new billing periods. Price changes do not affect mid-cycle commitments.`
            },
            {
              title: '4. Refund & Cancellation Policy',
              body: `Cloud SaaS: A 7-day cooling-off period applies from the date of first payment. If you are dissatisfied within 7 days and the service has not been deployed (VPS not yet provisioned), you are entitled to a full refund. Once deployment has begun, a pro-rata refund may be issued at the Provider's discretion, minus any provisioning costs incurred. On-Premises Licenses: Setup fees and one-time license fees are non-refundable once installation has commenced. Refund requests must be submitted in writing through the Client Portal or via WhatsApp. Stripe payments: refunds processed within 5–10 business days. Wire transfers: refunds may take up to 15 business days.`
            },
            {
              title: '5. Data Processing Agreement (DPA)',
              body: `Your data is yours. For on-premises deployments, all data resides exclusively on your own dedicated server — the Provider has no access to your operational data without explicit written consent. For cloud SaaS deployments, your data is stored on a dedicated VPS allocated to you; no data is shared between clients. The Provider implements industry-standard security measures including encrypted storage, SSL transit, daily backups (cloud tier), and role-based access control. The Provider will never sell, share, or monetise client data. In the event of a data breach, the Provider will notify the Client within 72 hours.`
            },
            {
              title: '6. Support Commitment',
              body: `All clients receive access to the Client Command Center from the date of their first payment. Support channels include: (a) Sovereign Support Grid (SSG) — AGI-powered diagnostic triage with automated priority routing and log analysis for POS, HMS, and PMS terminals. (b) Client Portal ticketing — response within 4 business hours for critical issues. (c) WhatsApp direct line (+880 1711 477 509) — available during Bangladesh business hours (9am–7pm, Sun–Thu). (d) Sandboxed Sovereign Patient Deploy (SPD) hot-patching for telemetry errors. AGI Dev Tokens (purchased separately) allow clients to submit custom feature requests.`
            },
            {
              title: '7. Intellectual Property',
              body: `Vigilant IT Solution retains all intellectual property rights over the Miracle software suite (source code, algorithms, designs, brand names). The Client is granted a non-exclusive, non-transferable licence to use the software for their own internal business operations. The Client may not resell, sublicense, reverse-engineer, or redistribute the software without written permission. The Client owns all data generated by their business operations within the platform. Upon termination or cancellation, the Client may export their data in standard formats (CSV, JSON) within 30 days; thereafter the Provider may purge the data.`
            },
            {
              title: '8. Disclaimer of Warranties ("AS-IS")',
              body: `THE MIRACLE SOFTWARE SUITE, AI (AGI) MODULES, AND PROVISIONED VPS INFRASTRUCTURE ARE PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS, WITH ALL FAULTS AND WITHOUT WARRANTIES OF ANY KIND. TO THE MAXIMUM EXTENT PERMITTED BY LAW, PROVIDER DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. PROVIDER DOES NOT WARRANT THAT THE SERVICES WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE. AI OUTPUTS ARE GENERATIVE AND EXPERIMENTAL; HUMAN VERIFICATION OF ALL AI OUTPUTS IS CLIENT'S SOLE RESPONSIBILITY.`
            },
            {
              title: '9. Limitation of Liability',
              body: `TO THE MAXIMUM EXTENT PERMITTED BY LAW, IN NO EVENT SHALL PROVIDER OR ITS AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, REVENUE, DATA, WORK STOPPAGE, OR COMPUTER FAILURE, ARISING OUT OF THE USE OR INABILITY TO USE THE SOFTWARE. PROVIDER'S TOTAL CUMULATIVE LIABILITY FOR ALL DIRECT CLAIMS UNDER THIS AGREEMENT IS STRICTLY LIMITED TO THE FEES PAID BY CLIENT TO PROVIDER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.`
            },
            {
              title: '10. Global Data Compliance (GDPR, CCPA, & HIPAA)',
              body: `Client agrees that: (a) GDPR/CCPA Compliance: Client acts as the Data Controller and Provider acts as the Data Processor. For on-premises sandboxed nodes, no customer data is transmitted to Provider. For SaaS provisioning, data storage is strictly isolated per tenant. Client is solely responsible for obtaining necessary cookie and marketing consent from end-users. (b) HIPAA Compliance: The standard Miracle POS/HMS suite is NOT configured for Protected Health Information (PHI) under HIPAA unless a specialized Medical Zone is purchased and a Business Associate Agreement (BAA) is signed. Client may not store patient health records or clinical files in standard retail/hospitality databases.`
            },
            {
              title: '11. Export Control & Sanctions',
              body: `Client represents and warrants that they are not located in, under the control of, or a national or resident of any country subject to international trade sanctions or embargoes (including but not limited to North Korea, Iran, Russia, Cuba, or Syria), and that they will not use, export, or redistribute the services in violation of US, EU, or UK export control laws.`
            },
            {
              title: '12. Governing Law & Dispute Resolution',
              body: `This Agreement and all disputes arising hereunder shall be governed by, and construed in accordance with, the laws of Bangladesh. Any dispute arising out of or in connection with this agreement shall be subject to the exclusive jurisdiction of the competent courts of Dhaka, Bangladesh.`
            },
          ].map((sec) => (
            <div key={sec.title}>
              <h4 className="font-orbitron font-bold text-white text-xs mb-2 uppercase tracking-wide">{sec.title}</h4>
              <p className="text-gray-400 leading-relaxed">{sec.body}</p>
            </div>
          ))}

          <div className="pt-4 border-t text-center text-[10px] text-gray-600" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
            Vigilant IT Solution · Dhaka, Bangladesh · +880 1711 477 509 · support@vigilantitsolution.com
          </div>
        </div>
        {/* Footer */}
        <div className="px-6 py-4 border-t flex items-center gap-4" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
          {!scrolled && (
            <p className="text-[9px] text-amber-400 font-mono flex items-center gap-1.5">
              <AlertCircle className="w-3 h-3" /> Scroll to the bottom to accept
            </p>
          )}
          {scrolled && (
            <button onClick={onAccept}
              className="flex-1 py-2.5 rounded-xl font-orbitron font-bold text-xs uppercase tracking-widest transition-all"
              style={{ background: 'linear-gradient(90deg,#00f2ff,#7c3aed)', color: '#000' }}>
              I Accept These Terms
            </button>
          )}
          <button onClick={onClose} className="text-[10px] text-gray-500 hover:text-white font-mono transition-colors">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// PURCHASE JOURNEY — What Happens After Payment
// ═══════════════════════════════════════════════════════════════════
function PurchaseJourney({ product }: { product: 'os' | 'hms' | 'pos' }) {
  const steps = [
    { icon: '✅', title: 'Payment Confirmed', desc: 'Invoice & receipt emailed within 2 minutes. Order reference number generated.' },
    { icon: '🔐', title: 'Client Portal Access (within 24h)', desc: 'Login credentials to your Client Command Center emailed. Track deployment live, chat with engineers, and access our Sovereign Support Grid (SSG) for AGI-powered diagnostics.' },
    { icon: '🖥️', title: 'Dedicated VPS Provisioned (within 48h)', desc: 'Your Hetzner VPS server configured. Custom domain, SSL, backup policies set up.' },
    { icon: '⚙️', title: 'Software Deployed (3–7 days)', desc: `Your licensed ${product === 'hms' ? 'HMS clinical' : product === 'pos' ? 'POS' : 'Miracle OS'} modules installed, configured & seeded with your data. Handover call with your account engineer.` },
    { icon: '🚀', title: 'Training & Go-Live (Day 7–14)', desc: 'Staff training sessions. Admin walkthrough. 24/7 Sovereign Support Grid (SSG) active with sandboxed Sovereign Patient Deploy (SPD) hot-patching.' },
  ];
  return (
    <div className="mt-5 mb-4 p-4 rounded-xl" style={{ border: '1px solid rgba(0,242,255,0.12)', background: 'rgba(0,242,255,0.02)' }}>
      <div className="flex items-center gap-2 mb-3">
        <ChevronRight className="w-3.5 h-3.5 text-cyan-400" />
        <span className="text-[10px] font-orbitron font-bold text-white uppercase tracking-widest">What Happens After Purchase</span>
      </div>
      <div className="space-y-2.5">
        {steps.map((s, i) => (
          <div key={i} className="flex gap-3 items-start">
            <span className="text-sm leading-none mt-0.5 shrink-0">{s.icon}</span>
            <div>
              <div className="text-[10px] font-bold text-white font-orbitron">{s.title}</div>
              <div className="text-[9px] text-gray-400 mt-0.5 leading-relaxed">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// CLIENT PORTAL PREVIEW CARD
// ═══════════════════════════════════════════════════════════════════
function ClientPortalPreview({ setActiveTab }: { setActiveTab?: (t: string) => void }) {
  return (
    <div className="mb-4 p-4 rounded-xl" style={{ border: '1px solid rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.04)' }}>
      <div className="flex items-center gap-2 mb-3">
        <Lock className="w-3.5 h-3.5 text-indigo-400" />
        <span className="text-[10px] font-orbitron font-bold text-white uppercase tracking-widest">Your Client Portal</span>
        <span className="text-[8px] font-mono px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8' }}>Available After Purchase</span>
      </div>
      <div className="grid grid-cols-2 gap-1.5 mb-3">
        {[
          { icon: '📊', text: 'Live Deployment Dashboard' },
          { icon: '🎫', text: 'Submit Feature Requests' },
          { icon: '💬', text: '24/7 Engineer Chat' },
          { icon: '📁', text: 'VPS Access Credentials' },
          { icon: '🎓', text: 'Training Session Booking' },
          { icon: '📋', text: 'All Invoices & Contracts' },
        ].map((item) => (
          <div key={item.text} className="flex items-center gap-1.5 text-[9px] text-gray-400">
            <span>{item.icon}</span><span>{item.text}</span>
          </div>
        ))}
      </div>
      {setActiveTab && (
        <button onClick={() => setActiveTab('client')}
          className="text-[9px] text-indigo-400 hover:text-indigo-300 font-orbitron font-bold underline transition-colors">
          Preview Client Portal →
        </button>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// HMS CONFIGURATOR
// ═══════════════════════════════════════════════════════════════════
const HMS_TIERS = [
  { id: 'essential', name: 'ESSENTIAL', icon: '🏥', zoneCount: 5, monthlyCloud: 299, sixMonthCloud: 1525, yearlyCloud: 2870, onetime: 4800,
    zones: ['HMS-Z-07', 'HMS-Z-30', 'HMS-Z-05', 'HMS-Z-06', 'HMS-Z-08'],
    pitch: 'Core clinical operations — bed management, admissions, billing & pharmacy.',
    badge: '' },
  { id: 'pro', name: 'PRO', icon: '🏨', zoneCount: 10, monthlyCloud: 499, sixMonthCloud: 2545, yearlyCloud: 4790, onetime: 8500,
    zones: ['HMS-Z-07', 'HMS-Z-30', 'HMS-Z-05', 'HMS-Z-06', 'HMS-Z-08', 'HMS-Z-09', 'HMS-Z-10', 'HMS-Z-12', 'HMS-Z-17', 'HMS-Z-11'],
    pitch: 'Full hospital ERP — clinical + HR + inventory + operations.',
    badge: 'MOST POPULAR' },
  { id: 'enterprise', name: 'ENTERPRISE', icon: '🏢', zoneCount: 17, monthlyCloud: 799, sixMonthCloud: 4075, yearlyCloud: 7670, onetime: 14000,
    zones: HMS_ZONES_DATA.map(z => z.id),
    pitch: 'All 17 clinical & administrative zones. Complete hospital transformation.',
    badge: 'FULL SUITE' },
];

const HMS_CATEGORIES = ['clinical', 'emergency', 'pharmacy', 'finance', 'hr', 'intelligence', 'portals'] as const;
const HMS_CAT_LABELS: Record<string, string> = {
  clinical: '🩺 Clinical Operations', emergency: '🚨 Emergency & ICU', pharmacy: '💊 Pharmacy & Lab',
  finance: '💰 Finance & Billing', hr: '👥 HR & Staff', intelligence: '🧠 Intelligence', portals: '📱 Portals'
};

function HMSConfigurator({
  hmsBillingCycle, setHmsBillingCycle,
  hmsTier, setHmsTier,
  hmsSelectedZones, setHmsSelectedZones,
  hmsZones,
  hmsCustomMode, setHmsCustomMode,
  getHmsTierPrice
}: any) {
  const customMode = hmsCustomMode;
  const setCustomMode = setHmsCustomMode;

  const activeTierData = HMS_TIERS.find(t => t.id === hmsTier) || HMS_TIERS[1];
  const zones = customMode ? hmsSelectedZones : activeTierData.zones;

  const getPrice = (tier: typeof HMS_TIERS[0]) => {
    if (hmsBillingCycle === 'onetime') return tier.onetime;
    if (hmsBillingCycle === 'yearly') return tier.yearlyCloud;
    if (hmsBillingCycle === 'six_months') return tier.sixMonthCloud;
    return tier.monthlyCloud;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="glass-panel p-6 rounded-2xl border border-white/5">
        <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-5">Configure Miracle HMS</h3>

        {/* Billing Cycle */}
        <div className="mb-6">
          <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-2 block">Billing / Deployment Model</label>
          <div className="grid grid-cols-2 @sm:grid-cols-4 gap-2">
            {[
              { id: 'monthly', label: 'MONTHLY', sub: 'Cloud SaaS', save: '' },
              { id: 'six_months', label: '6 MONTHS', sub: 'Cloud · Save 15%', save: '15%' },
              { id: 'yearly', label: 'YEARLY', sub: 'Cloud · Save 20%', save: '20%' },
              { id: 'onetime', label: 'ON-PREMISES', sub: 'One-time perpetual', save: '' },
            ].map(c => (
              <button key={c.id} onClick={() => setHmsBillingCycle(c.id)}
                className={`py-2.5 rounded-lg border text-center flex flex-col items-center transition-all ${hmsBillingCycle === c.id ? 'border-emerald-400/50 text-emerald-300' : 'border-white/5 text-gray-400 hover:text-white'}`}
                style={{ background: hmsBillingCycle === c.id ? 'rgba(16,185,129,0.1)' : 'rgba(0,0,0,0.4)' }}>
                <span className="text-xs font-orbitron font-bold">{c.label}</span>
                <span className="text-[8px] font-mono mt-0.5">{c.sub}</span>
                {c.save && <span className="text-[7px] bg-emerald-500/20 text-emerald-400 px-1 rounded mt-0.5">{c.save} OFF</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Tier Cards */}
        {!customMode && (
          <div className="mb-4">
            <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-3 block">Select Tier</label>
            <div className="grid grid-cols-1 @sm:grid-cols-3 gap-3">
              {HMS_TIERS.map(tier => {
                const price = getPrice(tier);
                const isActive = hmsTier === tier.id;
                return (
                  <button key={tier.id} onClick={() => setHmsTier(tier.id)}
                    className="p-4 rounded-xl border text-left flex flex-col gap-2 transition-all"
                    style={{
                      background: isActive ? 'rgba(16,185,129,0.08)' : 'rgba(0,0,0,0.4)',
                      borderColor: isActive ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.05)',
                      boxShadow: isActive ? '0 0 20px rgba(16,185,129,0.1)' : 'none',
                    }}>
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{tier.icon}</span>
                      {tier.badge && <span className="text-[7px] font-orbitron font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(16,185,129,0.2)', color: '#10b981' }}>{tier.badge}</span>}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold font-orbitron text-white uppercase tracking-wider">{tier.name}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">{tier.zoneCount} zones</div>
                    </div>
                    <div>
                      <div className="text-base font-bold font-orbitron" style={{ color: isActive ? '#10b981' : '#94a3b8' }}>
                        ${price.toLocaleString()}
                      </div>
                      <div className="text-[8px] text-gray-500 font-mono">{hmsBillingCycle === 'onetime' ? 'one-time' : `/${hmsBillingCycle === 'yearly' ? 'year' : hmsBillingCycle === 'six_months' ? '6mo' : 'mo'}`}</div>
                    </div>
                    <p className="text-[9px] text-gray-500 leading-relaxed">{tier.pitch}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Custom Zone Builder */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setCustomMode((v: boolean) => !v)}
            className="text-[9px] font-orbitron text-cyan-400 hover:text-cyan-300 transition-colors underline">
            {customMode ? '← Back to preset tiers' : 'Or build a custom zone plan →'}
          </button>
          {customMode && (
            <span className="text-[9px] font-mono text-gray-500">
              {hmsSelectedZones.length} zones · ~${(hmsSelectedZones.length * 69).toLocaleString()}/mo cloud est.
            </span>
          )}
        </div>

        {customMode && (
          <div className="space-y-4">
            {HMS_CATEGORIES.map(cat => {
              const catZones = hmsZones.filter((z: any) => z.category === cat);
              if (!catZones.length) return null;
              return (
                <div key={cat} className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-orbitron font-bold text-white uppercase tracking-wider mb-3">{HMS_CAT_LABELS[cat]}</h4>
                  <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                    {catZones.map((zone: any) => {
                      const checked = hmsSelectedZones.includes(zone.id);
                      const displayCloud = zone.cloudPrice > 0 ? zone.cloudPrice : 69;
                      const displayLocal = zone.localPrice > 0 ? zone.localPrice : 900;
                      return (
                        <label key={zone.id} className={`flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer select-none transition-all ${checked ? 'border-emerald-400/30 text-white' : 'border-white/5 text-gray-500 hover:border-white/10'}`}
                          style={{ background: checked ? 'rgba(16,185,129,0.03)' : 'rgba(0,0,0,0.4)' }}>
                          <input type="checkbox" checked={checked}
                            onChange={() => setHmsSelectedZones((prev: string[]) => checked ? prev.filter((i: string) => i !== zone.id) : [...prev, zone.id])}
                            className="mt-0.5 rounded" />
                          <div className="flex flex-col min-w-0">
                            <span className="text-[10px] font-bold font-orbitron tracking-wider truncate">{zone.code} — {zone.name}</span>
                            <span className="text-[9px] text-gray-400 mt-0.5 line-clamp-1">{zone.pitch.slice(0, 70)}…</span>
                            <span className="text-[8px] font-mono mt-0.5" style={{ color: checked ? '#10b981' : '#64748b' }}>
                              ${displayCloud}/mo · ${displayLocal.toLocaleString()} one-time
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// POS CONFIGURATOR
// ═══════════════════════════════════════════════════════════════════
const POS_TIERS = [
  { id: 'starter', name: 'STARTER', icon: '🛒', monthlyCloud: 99, yearlyCloud: 950, onetime: 2500,
    modules: ['POS-Z-29-FB', 'POS-Z-28-BOUTIQUE', 'POS-Z-CASHIER'],
    terminals: '3 terminals', badge: '', pitch: 'Core retail & F&B terminals with inventory sync.' },
  { id: 'business', name: 'BUSINESS', icon: '🏪', monthlyCloud: 199, yearlyCloud: 1910, onetime: 4500,
    modules: ['POS-Z-29-FB', 'POS-Z-28-BOUTIQUE', 'POS-Z-CASHIER', 'POS-Z-KDS', 'POS-Z-DELIVERY', 'POS-Z-INV', 'POS-Z-CRM'],
    terminals: 'Up to 10 terminals', badge: 'MOST POPULAR', pitch: 'Full-service multi-terminal POS with KDS, delivery & CRM.' },
  { id: 'enterprise', name: 'ENTERPRISE', icon: '🏭', monthlyCloud: 349, yearlyCloud: 3350, onetime: 7500,
    modules: POS_ZONES_DATA.map(z => z.id),
    terminals: 'Unlimited terminals', badge: 'FULL SUITE', pitch: 'All 14 POS modules — every terminal, every channel, every report.' },
];

const POS_CATEGORIES = ['terminals', 'guest', 'delivery', 'management', 'integration'] as const;
const POS_CAT_LABELS: Record<string, string> = {
  terminals: '🖥️ Department Terminals', guest: '👤 Guest Experience', delivery: '🚚 Delivery & Ordering',
  management: '📊 Management & Reports', integration: '🔗 Integrations'
};

// ═══════════════════════════════════════════════════════════════════
// MIRACLE OS — INDUSTRY VERTICALS & TIER DEFINITIONS
// Each vertical runs on the SAME kernel — different zone combos
// ═══════════════════════════════════════════════════════════════════
const OS_VERTICALS = [
  {
    id: 'hotel', icon: '🏨', name: 'Hotel & City Resort', color: '#00f2ff',
    sub: 'Star hotels, boutique properties, city resorts',
    desc: 'Full hotel PMS — reservations, F&B, spa, fleet, front desk & accounting.',
    tiers: [
      { id: 'core', name: 'CORE HOTEL', icon: '🏢', badge: '',
        desc: 'Front desk, POS, CRM & accounts. Operational on day one.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11','Z-12'],
        cloudMonthly: 299, cloudSixMonth: 1525, cloudYearly: 2870, onetime: 22000 },
      { id: 'operations', name: 'FULL OPERATIONS', icon: '🏨', badge: 'MOST POPULAR',
        desc: 'Core + Spa, Fleet, Boutique, F&B, Guest App & issue tracking.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11','Z-12','Z-27','Z-26','Z-28','Z-29','Z-GUEST','Z-16','Z-17'],
        cloudMonthly: 499, cloudSixMonth: 2545, cloudYearly: 4790, onetime: 36000 },
      { id: 'enterprise', name: 'ENTERPRISE', icon: '🌐', badge: 'FULL SUITE',
        desc: 'All ops + AGI Finance, War Room, SRE, Audit, Cinema & Marketing.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11','Z-11B','Z-11C','Z-12','Z-14','Z-16','Z-17','Z-18','Z-19','Z-20','Z-21','Z-23','Z-25','Z-26','Z-27','Z-28','Z-29','Z-AUDIT','Z-GUEST'],
        cloudMonthly: 799, cloudSixMonth: 4075, cloudYearly: 7670, onetime: 58000 },
    ],
  },
  {
    id: 'eco', icon: '🌿', name: 'Eco Resort & Villas', color: '#10b981',
    sub: 'Eco lodges, glamping, overwater bungalows, private retreats',
    desc: 'Sustainable hospitality — villa/bungalow grid, wellness, nature-based F&B, guest experience.',
    tiers: [
      { id: 'core', name: 'CORE ECO', icon: '🏕️', badge: '',
        desc: 'Villa/bungalow grid, reservations, checkout, POS & accounts.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11'],
        cloudMonthly: 199, cloudSixMonth: 1015, cloudYearly: 1910, onetime: 14000 },
      { id: 'operations', name: 'FULL OPERATIONS', icon: '🌿', badge: 'MOST POPULAR',
        desc: 'Core + Spa, Fleet, Inventory, Guest App & issue tracking.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11','Z-27','Z-26','Z-12','Z-16','Z-17','Z-GUEST'],
        cloudMonthly: 349, cloudSixMonth: 1780, cloudYearly: 3350, onetime: 24000 },
      { id: 'enterprise', name: 'ENTERPRISE', icon: '🌐', badge: 'FULL SUITE',
        desc: 'All eco zones + AGI Finance, War Room, Marketing & SRE.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-09','Z-10','Z-11','Z-11B','Z-12','Z-14','Z-16','Z-17','Z-18','Z-19','Z-20','Z-21','Z-23','Z-25','Z-26','Z-27','Z-AUDIT','Z-GUEST'],
        cloudMonthly: 599, cloudSixMonth: 3055, cloudYearly: 5750, onetime: 42000 },
    ],
  },
  {
    id: 'pms', icon: '🏢', name: 'Property Investment & PMS', color: '#7c3aed',
    sub: 'Serviced apartments, fractional ownership, real estate developers',
    desc: 'Sovereign PMS — 5 ownership models, mortgage engine, UDI yield distribution, owner portal & OTA bridge.',
    tiers: [
      { id: 'core', name: 'CORE PMS', icon: '🏗️', badge: '',
        desc: 'Portfolio contracts, ownership engine, mortgage daemon & owner portal.',
        zones: ['Z-07','Z-30','Z-11','Z-OWNER','Z-05'],
        cloudMonthly: 249, cloudSixMonth: 1270, cloudYearly: 2390, onetime: 18000 },
      { id: 'operations', name: 'FULL PMS', icon: '🏢', badge: 'MOST POPULAR',
        desc: 'Core + OTA Bridge, Property Marketplace, CRM, Checkout & Accounts.',
        zones: ['Z-07','Z-30','Z-31','Z-11','Z-OWNER','Z-05','Z-08','Z-10','Z-PROP'],
        cloudMonthly: 449, cloudSixMonth: 2290, cloudYearly: 4310, onetime: 30000 },
      { id: 'enterprise', name: 'ENTERPRISE PMS', icon: '🌐', badge: 'FULL SUITE',
        desc: 'All PMS + Hotel ops + AGI Finance + War Room + B2B Marketplace.',
        zones: ['Z-07','Z-30','Z-31','Z-11','Z-11B','Z-11C','Z-OWNER','Z-05','Z-06','Z-08','Z-09','Z-10','Z-12','Z-19','Z-20','Z-23','Z-AUDIT','Z-PROP','Z-WEB'],
        cloudMonthly: 699, cloudSixMonth: 3565, cloudYearly: 6710, onetime: 48000 },
    ],
  },
  {
    id: 'mixed', icon: '🏬', name: 'Mixed-Use Complex', color: '#f59e0b',
    sub: 'Hotel + Property Investment + Retail campus',
    desc: 'Full hotel ops, PMS investment platform, retail, fleet, spa & marketplace — one sovereign kernel.',
    tiers: [
      { id: 'core', name: 'MIXED CORE', icon: '🏙️', badge: '',
        desc: 'Hotel + PMS + accounting foundation.',
        zones: ['Z-07','Z-05','Z-08','Z-06','Z-10','Z-09','Z-11','Z-30','Z-OWNER'],
        cloudMonthly: 449, cloudSixMonth: 2290, cloudYearly: 4310, onetime: 32000 },
      { id: 'operations', name: 'MIXED FULL', icon: '🏬', badge: 'MOST POPULAR',
        desc: 'Core + Spa, Fleet, Boutique, F&B, Guest App, PMS, OTA & Marketplace.',
        zones: ['Z-07','Z-05','Z-06','Z-08','Z-09','Z-10','Z-11','Z-12','Z-16','Z-17','Z-26','Z-27','Z-28','Z-29','Z-30','Z-31','Z-GUEST','Z-OWNER','Z-PROP'],
        cloudMonthly: 799, cloudSixMonth: 4075, cloudYearly: 7670, onetime: 56000 },
      { id: 'enterprise', name: 'SOVEREIGN FULL', icon: '🌐', badge: 'SOVEREIGN',
        desc: 'Every zone. Complete enterprise sovereignty — no limits.',
        zones: ['Z-07','Z-05','Z-06','Z-08','Z-09','Z-10','Z-11','Z-11B','Z-11C','Z-12','Z-14','Z-16','Z-17','Z-18','Z-19','Z-20','Z-21','Z-23','Z-25','Z-26','Z-27','Z-28','Z-29','Z-30','Z-31','Z-AUDIT','Z-GUEST','Z-OWNER','Z-PROP','Z-WEB'],
        cloudMonthly: 1299, cloudSixMonth: 6625, cloudYearly: 12470, onetime: 88000 },
    ],
  },
];
type OSVerticalId = 'hotel' | 'eco' | 'pms' | 'mixed';
type OSTierId = 'core' | 'operations' | 'enterprise';

function POSConfigurator({
  posBillingCycle, setPosBillingCycle,
  posTier, setPosTier,
  posSelectedModules, setPosSelectedModules,
  posZones,
  posCustomMode, setPosCustomMode,
  getPosTierPrice
}: any) {
  const customMode = posCustomMode;
  const setCustomMode = setPosCustomMode;
  const activeTier = POS_TIERS.find(t => t.id === posTier) || POS_TIERS[1];

  const getPrice = (tier: typeof POS_TIERS[0]) => {
    if (posBillingCycle === 'onetime') return tier.onetime;
    if (posBillingCycle === 'yearly') return tier.yearlyCloud;
    return tier.monthlyCloud;
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="glass-panel p-6 rounded-2xl border border-white/5">
        <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-5">Configure Miracle POS</h3>

        {/* Billing Cycle */}
        <div className="mb-6">
          <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-2 block">Billing / Deployment Model</label>
          <div className="grid grid-cols-3 gap-2">
            {[
              { id: 'monthly', label: 'MONTHLY', sub: 'Cloud SaaS', save: '' },
              { id: 'yearly', label: 'YEARLY', sub: 'Cloud · Save 20%', save: '20%' },
              { id: 'onetime', label: 'ON-PREMISES', sub: 'One-time perpetual', save: '' },
            ].map(c => (
              <button key={c.id} onClick={() => setPosBillingCycle(c.id)}
                className={`py-2.5 rounded-lg border text-center flex flex-col items-center transition-all ${posBillingCycle === c.id ? 'border-amber-400/50 text-amber-300' : 'border-white/5 text-gray-400 hover:text-white'}`}
                style={{ background: posBillingCycle === c.id ? 'rgba(245,158,11,0.1)' : 'rgba(0,0,0,0.4)' }}>
                <span className="text-xs font-orbitron font-bold">{c.label}</span>
                <span className="text-[8px] font-mono mt-0.5">{c.sub}</span>
                {c.save && <span className="text-[7px] bg-amber-500/20 text-amber-400 px-1 rounded mt-0.5">{c.save} OFF</span>}
              </button>
            ))}
          </div>
        </div>

        {/* POS Tier Cards */}
        {!customMode && (
          <div className="mb-4">
            <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-3 block">Select Plan</label>
            <div className="grid grid-cols-1 @sm:grid-cols-3 gap-3">
              {POS_TIERS.map(tier => {
                const price = getPrice(tier);
                const isActive = posTier === tier.id;
                return (
                  <button key={tier.id} onClick={() => setPosTier(tier.id)}
                    className="p-4 rounded-xl border text-left flex flex-col gap-2 transition-all"
                    style={{
                      background: isActive ? 'rgba(245,158,11,0.08)' : 'rgba(0,0,0,0.4)',
                      borderColor: isActive ? 'rgba(245,158,11,0.4)' : 'rgba(255,255,255,0.05)',
                      boxShadow: isActive ? '0 0 20px rgba(245,158,11,0.1)' : 'none',
                    }}>
                    <div className="flex items-center justify-between">
                      <span className="text-xl">{tier.icon}</span>
                      {tier.badge && <span className="text-[7px] font-orbitron font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: 'rgba(245,158,11,0.2)', color: '#f59e0b' }}>{tier.badge}</span>}
                    </div>
                    <div>
                      <div className="text-[10px] font-bold font-orbitron text-white uppercase tracking-wider">{tier.name}</div>
                      <div className="text-[9px] text-gray-400 mt-0.5">{tier.terminals}</div>
                    </div>
                    <div>
                      <div className="text-base font-bold font-orbitron" style={{ color: isActive ? '#f59e0b' : '#94a3b8' }}>
                        ${price.toLocaleString()}
                      </div>
                      <div className="text-[8px] text-gray-500 font-mono">{posBillingCycle === 'onetime' ? 'one-time + $2,500 setup' : `/${posBillingCycle === 'yearly' ? 'year' : 'mo'}`}</div>
                    </div>
                    <p className="text-[9px] text-gray-500 leading-relaxed">{tier.pitch}</p>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Custom Module Picker */}
        <div className="flex items-center gap-3 mb-4">
          <button onClick={() => setCustomMode((v: boolean) => !v)}
            className="text-[9px] font-orbitron text-cyan-400 hover:text-cyan-300 transition-colors underline">
            {customMode ? '← Back to preset plans' : 'Or pick individual modules →'}
          </button>
          {customMode && (
            <span className="text-[9px] font-mono text-gray-500">
              {posSelectedModules.length} modules selected
            </span>
          )}
        </div>

        {customMode && (
          <div className="space-y-4">
            {POS_CATEGORIES.map(cat => {
              const catZones = posZones.filter((z: any) => z.category === cat);
              if (!catZones.length) return null;
              return (
                <div key={cat} className="bg-black/30 p-4 rounded-xl border border-white/5">
                  <h4 className="text-[10px] font-orbitron font-bold text-white uppercase tracking-wider mb-3">{POS_CAT_LABELS[cat]}</h4>
                  <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                    {catZones.map((zone: any) => {
                      const checked = posSelectedModules.includes(zone.id);
                      const displayCloud = zone.cloudPrice > 0 ? zone.cloudPrice : 49;
                      const displayLocal = zone.localPrice > 0 ? zone.localPrice : 800;
                      return (
                        <label key={zone.id} className={`flex items-start gap-3 p-2.5 rounded-lg border cursor-pointer select-none transition-all ${checked ? 'border-amber-400/30 text-white' : 'border-white/5 text-gray-500 hover:border-white/10'}`}
                          style={{ background: checked ? 'rgba(245,158,11,0.03)' : 'rgba(0,0,0,0.4)' }}>
                          <input type="checkbox" checked={checked}
                            onChange={() => setPosSelectedModules((prev: string[]) => checked ? prev.filter((i: string) => i !== zone.id) : [...prev, zone.id])}
                            className="mt-0.5 rounded" />
                          <div className="flex flex-col min-w-0">
                            <span className="text-[10px] font-bold font-orbitron tracking-wider truncate">{zone.code} — {zone.name}</span>
                            <span className="text-[9px] text-gray-400 mt-0.5 line-clamp-1">{zone.pitch.slice(0, 70)}…</span>
                            <span className="text-[8px] font-mono mt-0.5" style={{ color: checked ? '#f59e0b' : '#64748b' }}>
                              ${displayCloud}/mo · ${displayLocal.toLocaleString()} one-time
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ═══════════════════════════════════════════════════════════════════
export default function PricePlanTab(p: any) {
  const {
    priceType, setPriceType, cloudCycle, setCloudCycle,
    selectedZones, setSelectedZones,
    deviceTerminals, setDeviceTerminals,
    deviceScanners, setDeviceScanners,
    deviceTablets, setDeviceTablets,
    customTokens, setCustomTokens,
    calculatePrice, ZONES_DATA,
    saveCrmLead, layout,
    setActiveTab,
  } = p;

  const isLight = layout?.theme === 'light';

  // ─── Product Selection ─────────────────────────────────────────
  const [selectedProduct, setSelectedProduct] = useState<'os' | 'hms' | 'pos'>('os');

  // AGI Sync listener for PricePlanTab
  useEffect(() => {
    const handleAgiSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail) return;
      const { zones, industry } = customEvent.detail;

      let product: 'os' | 'hms' | 'pos' = 'os';
      if (industry === 'healthcare') {
        product = 'hms';
      } else if (industry === 'restaurant') {
        product = 'pos';
      }

      setSelectedProduct(product);
      if (product === 'os') {
        setBuilderMode(true);
      }
    };

    window.addEventListener('miracle-ai-sync-zones', handleAgiSync);
    return () => window.removeEventListener('miracle-ai-sync-zones', handleAgiSync);
  }, []);

  // ─── OS State ─────────────────────────────────────────────────
  const [builderMode, setBuilderMode] = useState(false);
  const [osVertical, setOsVertical] = useState<OSVerticalId>('hotel');
  const [osTier, setOsTier] = useState<OSTierId>('operations');
  const [osShowZones, setOsShowZones] = useState(false);
  const [valueOpen, setValueOpen] = useState(true);
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(new Set());
  const [demoLoading, setDemoLoading] = useState(false);

  // ─── HMS State ────────────────────────────────────────────────
  const [hmsBillingCycle, setHmsBillingCycle] = useState<string>('monthly');
  const [hmsTier, setHmsTier] = useState<string>('pro');
  const [hmsSelectedZones, setHmsSelectedZones] = useState<string[]>([]);
  const [hmsCustomMode, setHmsCustomMode] = useState(false);

  // ─── POS State ────────────────────────────────────────────────
  const [posBillingCycle, setPosBillingCycle] = useState<string>('monthly');
  const [posTier, setPosTier] = useState<string>('business');
  const [posSelectedModules, setPosSelectedModules] = useState<string[]>([]);
  const [posCustomMode, setPosCustomMode] = useState(false);

  // Resolve custom zones from layout or fall back to defaults
  const getHmsZones = () => {
    const pageComps = layout?.pages?.solutions_hms || [];
    const catComp = pageComps.find((c: any) => c.type === 'zone_catalog');
    const saved = catComp?.zones || [];
    return (HMS_ZONES_DATA as any[]).map(z => {
      const override = saved.find((c: any) => c.id === z.id);
      return override ? { ...z, ...override } : z;
    });
  };

  const getPosZones = () => {
    const pageComps = layout?.pages?.solutions_pos || [];
    const catComp = pageComps.find((c: any) => c.type === 'zone_catalog');
    const saved = catComp?.zones || [];
    return (POS_ZONES_DATA as any[]).map(z => {
      const override = saved.find((c: any) => c.id === z.id);
      return override ? { ...z, ...override } : z;
    });
  };

  const hmsZones = getHmsZones();
  const posZones = getPosZones();

  const getHmsTierPrice = (tierZones: string[], cycle: string) => {
    let cloudSum = 0;
    let localSum = 0;
    tierZones.forEach(id => {
      const z = hmsZones.find(x => x.id === id);
      if (z) {
        cloudSum += z.cloudPrice > 0 ? z.cloudPrice : 69;
        localSum += z.localPrice > 0 ? z.localPrice : 900;
      }
    });

    if (cycle === 'onetime') return localSum;
    
    let monthly = cloudSum;
    let discount = 1.0;
    if (tierZones.length <= 5) discount = 0.87;
    else if (tierZones.length <= 10) discount = 0.73;
    else discount = 0.68;
    
    const discountedMonthly = Math.round(monthly * discount);
    
    if (cycle === 'yearly') return discountedMonthly * 12 * 0.80; // 20% off
    if (cycle === 'six_months') return discountedMonthly * 6 * 0.85; // 15% off
    return discountedMonthly;
  };

  const getPosTierPrice = (tierModules: string[], cycle: string) => {
    let cloudSum = 0;
    let localSum = 0;
    tierModules.forEach(id => {
      const z = posZones.find(x => x.id === id);
      if (z) {
        cloudSum += z.cloudPrice > 0 ? z.cloudPrice : 49;
        localSum += z.localPrice > 0 ? z.localPrice : 800;
      }
    });

    if (cycle === 'onetime') return localSum;

    let monthly = cloudSum;
    let discount = 1.0;
    if (tierModules.length <= 3) discount = 0.68;
    else if (tierModules.length <= 7) discount = 0.58;
    else discount = 0.89;

    const discountedMonthly = Math.round(monthly * discount);

    if (cycle === 'yearly') return discountedMonthly * 12 * 0.80; // 20% off
    return discountedMonthly;
  };

  const getHmsCustomPrice = (selectedIds: string[], cycle: string) => {
    let cloudSum = 0;
    let localSum = 0;
    selectedIds.forEach(id => {
      const z = hmsZones.find(x => x.id === id);
      if (z) {
        cloudSum += z.cloudPrice > 0 ? z.cloudPrice : 69;
        localSum += z.localPrice > 0 ? z.localPrice : 900;
      }
    });

    if (cycle === 'onetime') return localSum;
    if (cycle === 'yearly') return cloudSum * 12 * 0.80;
    if (cycle === 'six_months') return cloudSum * 6 * 0.85;
    return cloudSum;
  };

  const getPosCustomPrice = (selectedIds: string[], cycle: string) => {
    let cloudSum = 0;
    let localSum = 0;
    selectedIds.forEach(id => {
      const z = posZones.find(x => x.id === id);
      if (z) {
        cloudSum += z.cloudPrice > 0 ? z.cloudPrice : 49;
        localSum += z.localPrice > 0 ? z.localPrice : 800;
      }
    });

    if (cycle === 'onetime') return localSum;
    if (cycle === 'yearly') return cloudSum * 12 * 0.80;
    return cloudSum;
  };

  // ─── T&C / Checkout ───────────────────────────────────────────
  const [showTermsModal, setShowTermsModal] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [tcAccepted, setTcAccepted] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'whatsapp'>('card');
  const [submitted, setSubmitted] = useState(false);
  const [stripeLoading, setStripeLoading] = useState(false);
  const [stripeError, setStripeError] = useState('');
  const [chkName, setChkName] = useState('');
  const [chkEmail, setChkEmail] = useState('');
  const [chkCompany, setChkCompany] = useState('');
  const [chkPhone, setChkPhone] = useState('');
  const [chkAddress, setChkAddress] = useState('');
  const [chkEmployees, setChkEmployees] = useState('');
  const [chkVatNo, setChkVatNo] = useState('');

  const stripeKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';
  const isLocalhost = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const stripeConfigured = isLocalhost || (stripeKey.length > 10 && !stripeKey.includes('PASTE_YOUR_KEY'));

  const miracleBase = typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:3000' : 'https://miracle.vigilantitsolution.com';

  // ─── OS Pricing (Vertical + Tier based) ───────────────────────
  const VAT = layout?.pricingSettings?.vatRate ?? VAT_RATE;
  const activeOSV = OS_VERTICALS.find(v => v.id === osVertical) || OS_VERTICALS[0];
  const activeOSTierData = activeOSV.tiers.find(t => t.id === osTier) || activeOSV.tiers[1];
  const zonesCount = activeOSTierData.zones.length;
  const osBase = priceType === 'local' ? activeOSTierData.onetime
    : cloudCycle === 'yearly' ? activeOSTierData.cloudYearly
    : cloudCycle === 'six_months' ? activeOSTierData.cloudSixMonth
    : activeOSTierData.cloudMonthly;
  const installFee = priceType === 'local' ? 5000 : 0;
  const hardwareCost = ((deviceTerminals || 0) * 450) + ((deviceScanners || 0) * 300) + ((deviceTablets || 0) * 150);
  const tokenCost = (customTokens || 0) * 500;
  const osNet = osBase + installFee + hardwareCost + tokenCost;
  const osVat = Math.round(osNet * VAT);
  const osTotal = osNet + osVat;

  // ─── HMS Pricing ──────────────────────────────────────────────
  const activeTierData = HMS_TIERS.find(t => t.id === hmsTier) || HMS_TIERS[1];
  const hmsBase = hmsCustomMode
    ? getHmsCustomPrice(hmsSelectedZones, hmsBillingCycle)
    : (hmsBillingCycle === 'onetime' ? activeTierData.onetime
       : hmsBillingCycle === 'yearly' ? activeTierData.yearlyCloud
       : hmsBillingCycle === 'six_months' ? activeTierData.sixMonthCloud
       : activeTierData.monthlyCloud);
  const hmsSetup = hmsBillingCycle === 'onetime' ? 5000 : 0;
  const hmsNet = hmsBase + hmsSetup;
  const hmsVat = Math.round(hmsNet * VAT);
  const hmsTotal = hmsNet + hmsVat;

  // ─── POS Pricing ──────────────────────────────────────────────
  const activePOSTier = POS_TIERS.find(t => t.id === posTier) || POS_TIERS[1];
  const posBase = posCustomMode
    ? getPosCustomPrice(posSelectedModules, posBillingCycle)
    : (posBillingCycle === 'onetime' ? activePOSTier.onetime
       : posBillingCycle === 'yearly' ? activePOSTier.yearlyCloud
       : activePOSTier.monthlyCloud);
  const posSetup = posBillingCycle === 'onetime' ? 2500 : 0;
  const posNet = posBase + posSetup;
  const posVat = Math.round(posNet * VAT);
  const posTotal = posNet + posVat;

  // ─── Active product totals ────────────────────────────────────
  const grandTotal = selectedProduct === 'os' ? osTotal : selectedProduct === 'hms' ? hmsTotal : posTotal;
  const netAmount = selectedProduct === 'os' ? osNet : selectedProduct === 'hms' ? hmsNet : posNet;
  const vatAmount = selectedProduct === 'os' ? osVat : selectedProduct === 'hms' ? hmsVat : posVat;

  const invoiceRef = `VIS-PO-${new Date().getFullYear()}-${String(Date.now()).slice(-5)}`;
  const productLabel = selectedProduct === 'hms' ? 'Miracle HMS' : selectedProduct === 'pos' ? 'Miracle POS' : 'Miracle OS';
  const tierLabel = selectedProduct === 'hms'
    ? `${activeTierData.name} (${hmsBillingCycle})`
    : selectedProduct === 'pos'
    ? `${activePOSTier.name} (${posBillingCycle})`
    : `${activeOSV.name} · ${activeOSTierData.name} — ${zonesCount} zones (${priceType === 'cloud' ? cloudCycle : 'on-premises'})`;

  // ─── OS Market Comparison (Vertical-based) ────────────────────
  const VERTICAL_MARKET_DATA: Record<string, { name: string; price: number }[]> = {
    hotel: [
      { name: 'Oracle OPERA Cloud PMS', price: 580 },
      { name: 'Micros Simphony POS', price: 280 },
      { name: 'Agilysys Spa & Wellness', price: 240 },
      { name: 'M3 Hotel Accounting Suite', price: 320 },
      { name: 'Knowcross HK Operations', price: 190 },
    ],
    eco: [
      { name: 'Lodgify + ResNexus PMS', price: 310 },
      { name: 'Mindbody Wellness Platform', price: 180 },
      { name: 'Restaurant365 F&B Manager', price: 190 },
      { name: 'Homebase HR & Payroll', price: 120 },
    ],
    pms: [
      { name: 'Yardi Voyager PMS', price: 680 },
      { name: 'AppFolio Investment Manager', price: 420 },
      { name: 'MRI Software GL Accounting', price: 350 },
      { name: 'RealPage OTA Connect', price: 280 },
      { name: 'Buildium Owner Portal', price: 220 },
    ],
    mixed: [
      { name: 'Oracle OPERA Cloud PMS', price: 580 },
      { name: 'Yardi Voyager PMS', price: 680 },
      { name: 'Micros Simphony POS', price: 280 },
      { name: 'Sage Business Cloud', price: 380 },
      { name: 'ADP Workforce HR & Payroll', price: 450 },
      { name: 'Zoho CRM Enterprise', price: 250 },
    ],
  };
  const ADDON_ZONES = ['Z-PROP', 'Z-WEB', 'Z-CONCIERGE', 'Z-ECOM', 'Z-HOST'];
  const toggleAddon = (id: string) =>
    setSelectedAddons(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  const addonZoneObjects = (ZONES_DATA || []).filter((z: any) => ADDON_ZONES.includes(z.id));
  const addonTotal = addonZoneObjects.filter((z: any) => selectedAddons.has(z.id)).reduce((sum: number, z: any) => sum + (z.cloudPrice || 0), 0);
  const marketComparison = VERTICAL_MARKET_DATA[osVertical] || [];
  const marketTotal = marketComparison.reduce((s, i) => s + i.price, 0);
  const miracleMonthlyCost = priceType === 'cloud'
    ? (cloudCycle === 'yearly' ? Math.round(activeOSTierData.cloudYearly / 12)
      : cloudCycle === 'six_months' ? Math.round(activeOSTierData.cloudSixMonth / 6)
      : activeOSTierData.cloudMonthly)
    : activeOSTierData.onetime;

  // ─── Checkout handlers ────────────────────────────────────────
  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tcAccepted) { alert('Please read and accept the Terms & Conditions to proceed.'); return; }
    try {
      await saveCrmLead?.({
        name: chkName, email: chkEmail, company: chkCompany, phone: chkPhone,
        address: chkAddress, employees: chkEmployees, vat_number: chkVatNo,
        plan: `${productLabel} | ${tierLabel} | $${grandTotal} USD`, source: 'price_plan_checkout',
      });
    } catch (_) {}
    const msg = encodeURIComponent(
      `*PURCHASE ORDER — VIGILANT IT SOLUTION*\nRef: ${invoiceRef}\n\n` +
      `Client: ${chkName}\nCompany: ${chkCompany}\nEmail: ${chkEmail}\nPhone: ${chkPhone}\nAddress: ${chkAddress}\nEmployees: ${chkEmployees}\n\n` +
      `*PRODUCT:* ${productLabel}\n*PLAN:* ${tierLabel}\n*GRAND TOTAL: $${grandTotal.toLocaleString()} USD*\n\nPlease confirm payment and deployment schedule.`
    );
    window.open(`https://wa.me/8801711477509?text=${msg}`, '_blank');
    setSubmitted(true);
  };

  const handleStripeCheckout = async () => {
    if (!tcAccepted) { alert('Please read and accept the Terms & Conditions to proceed.'); return; }
    if (!chkName || !chkEmail || !chkCompany || !chkPhone) {
      alert('Please fill in your Full Name, Email, Company, and Phone before paying.'); return;
    }
    setStripeLoading(true); setStripeError('');
    
    // ─── Local Mock Payment Bypass ───
    if (isLocalhost && (!stripeKey || stripeKey.includes('PASTE_YOUR_KEY'))) {
      setTimeout(() => {
        const mockSession = {
          isLoggedIn: true,
          role: "CLIENT" as const,
          username: chkName.split(" ")[0] || "smartcrusher909",
          tokens: 50,
          email: chkEmail || "smartcrusher909@gmail.com",
          clientId: "local-checkout-client",
          licenseKey: `M${selectedProduct.substring(0,3).toUpperCase()}-FULL-2026-MOCK`
        };
        localStorage.setItem("miracle_auth_session", JSON.stringify(mockSession));
        alert(`💳 [LOCAL MOCK STRIPE CHECKOUT]\n\nSimulating successful Stripe payment of $${grandTotal.toLocaleString()} USD!\n\nUnlocking your license key and local downloads.`);
        if (p.setAuthSession) p.setAuthSession(mockSession);
        if (p.setActiveTab) p.setActiveTab("client-area");
        setStripeLoading(false);
      }, 1500);
      return;
    }

    try {
      await saveCrmLead?.({
        name: chkName, email: chkEmail, company: chkCompany, phone: chkPhone,
        plan: `${productLabel} | ${tierLabel} | $${grandTotal} USD`, source: 'stripe_checkout',
      });
    } catch (_) {}
    try {
      const res = await fetch('/api/stripe/checkout', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          grandTotal, invoiceRef,
          customerName: chkName, customerEmail: chkEmail,
          customerCompany: chkCompany, customerPhone: chkPhone,
          deploymentType: selectedProduct, zonesCount,
          orderSummary: `${productLabel} | ${tierLabel} | $${grandTotal} USD`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.url) throw new Error(data.error || 'Failed to create checkout session');
      window.location.href = data.url;
    } catch (err: any) {
      setStripeError(err.message || 'Payment error. Please try WhatsApp.');
      setStripeLoading(false);
    }
  };

  // ─── Product accent colors ────────────────────────────────────
  const accent = selectedProduct === 'hms'
    ? { color: '#10b981', bg: 'rgba(16,185,129,0.1)', border: 'rgba(16,185,129,0.3)', glow: 'rgba(16,185,129,0.1)' }
    : selectedProduct === 'pos'
    ? { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', glow: 'rgba(245,158,11,0.1)' }
    : { color: '#00f2ff', bg: 'rgba(0,242,255,0.1)', border: 'rgba(0,242,255,0.3)', glow: 'rgba(0,242,255,0.1)' };

  // ─────────────────────────────────────────────────────────────
  return (
    <div className="animate-in fade-in duration-300">
      {showTermsModal && (
        <TermsModal
          onAccept={() => { setTcAccepted(true); setShowTermsModal(false); }}
          onClose={() => setShowTermsModal(false)}
        />
      )}

      {/* ══ PRODUCT SELECTOR ══ */}
      <div className="mb-8">
        <p className="text-[10px] font-orbitron text-gray-500 uppercase tracking-widest mb-3">Select Your Solution</p>
        <div className="grid grid-cols-3 gap-3">
          {[
            { id: 'os', label: 'MIRACLE OS', sub: 'Hotel ERP Platform', icon: '🌐',
              desc: 'Enterprise property management, POS, accounting & operations for hotels, resorts & serviced apartments.',
              color: '#00f2ff', bg: 'rgba(0,242,255,0.06)', border: 'rgba(0,242,255,0.25)' },
            { id: 'hms', label: 'MIRACLE HMS', sub: 'Hospital Management', icon: '🏥',
              desc: 'Clinical command center, ADT, OT scheduling, pharmacy, billing & HR for hospitals and clinics.',
              color: '#10b981', bg: 'rgba(16,185,129,0.06)', border: 'rgba(16,185,129,0.25)' },
            { id: 'pos', label: 'MIRACLE POS', sub: 'Point of Sale', icon: '🛒',
              desc: 'Multi-terminal POS with KDS, delivery, inventory, analytics & room-charge integration.',
              color: '#f59e0b', bg: 'rgba(245,158,11,0.06)', border: 'rgba(245,158,11,0.25)' },
          ].map(prod => (
            <button key={prod.id} onClick={() => setSelectedProduct(prod.id as any)}
              className="p-4 rounded-2xl border text-left flex flex-col gap-2 transition-all"
              style={{
                background: selectedProduct === prod.id ? prod.bg : 'rgba(0,0,0,0.3)',
                borderColor: selectedProduct === prod.id ? prod.border : 'rgba(255,255,255,0.05)',
                boxShadow: selectedProduct === prod.id ? `0 0 30px ${prod.bg}` : 'none',
              }}>
              <div className="flex items-center justify-between">
                <span className="text-2xl">{prod.icon}</span>
                {selectedProduct === prod.id && (
                  <span className="text-[7px] font-orbitron font-bold px-1.5 py-0.5 rounded-full"
                    style={{ background: prod.bg, color: prod.color, border: `1px solid ${prod.border}` }}>SELECTED</span>
                )}
              </div>
              <div>
                <div className="text-[10px] font-bold font-orbitron uppercase tracking-wider"
                  style={{ color: selectedProduct === prod.id ? prod.color : '#fff' }}>{prod.label}</div>
                <div className="text-[9px] text-gray-500 font-mono">{prod.sub}</div>
              </div>
              <p className="text-[9px] text-gray-500 leading-relaxed hidden @sm:block">{prod.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* ══ MAIN LAYOUT ══ */}
      <div className="grid grid-cols-1 @xl:grid-cols-12 gap-6 items-start">

        {/* ══════════════ LEFT: Configurator ══════════════ */}
        <div className="@xl:col-span-7 flex flex-col gap-6">

          {/* ── MIRACLE OS Configurator ── */}
          {selectedProduct === 'os' && (
            <>
              {/* Mode toggle */}
              <div className="flex items-center gap-3 mb-2 p-1 rounded-xl w-fit"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <button onClick={() => setBuilderMode(false)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all"
                  style={{ background: !builderMode ? 'rgba(0,242,255,0.12)' : 'transparent', color: !builderMode ? '#00f2ff' : '#64748b', border: !builderMode ? '1px solid rgba(0,242,255,0.25)' : '1px solid transparent' }}>
                  <CreditCard size={14} /> Standard Plans
                </button>
                <button onClick={() => setBuilderMode(true)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all"
                  style={{ background: builderMode ? 'rgba(99,102,241,0.15)' : 'transparent', color: builderMode ? '#818cf8' : '#64748b', border: builderMode ? '1px solid rgba(99,102,241,0.3)' : '1px solid transparent' }}>
                  <Zap size={14} />
                  <span>Build Your Plan</span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded-full font-mono"
                    style={{ background: 'rgba(99,102,241,0.2)', color: '#818cf8' }}>AI</span>
                </button>
              </div>

              {builderMode ? (
                <div className="-mx-4 @md:-mx-6"><EnterprisePlanBuilder saveCrmLead={saveCrmLead} /></div>
              ) : (
                <div className="glass-panel p-6 rounded-2xl border border-white/5">
                  <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-5">Configure Miracle OS</h3>

                  {/* ── Step 1: Industry Vertical ── */}
                  <div className="mb-6 border-b border-white/5 pb-6">
                    <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-1 block">
                      Step 1 — What Type of Business Are You?
                    </label>
                    <p className="text-[9px] text-gray-500 mb-4 font-mono leading-relaxed">
                      Miracle OS is a single kernel powering multiple industry verticals. Select yours — the right zones are auto-configured.
                    </p>
                    <div className="grid grid-cols-2 gap-3">
                      {OS_VERTICALS.map(v => {
                        const isActive = osVertical === v.id;
                        return (
                          <button key={v.id} onClick={() => { setOsVertical(v.id as OSVerticalId); setOsShowZones(false); }}
                            className="p-4 rounded-xl border text-left flex flex-col gap-2 transition-all"
                            style={{
                              background: isActive ? `${v.color}08` : 'rgba(0,0,0,0.4)',
                              borderColor: isActive ? `${v.color}50` : 'rgba(255,255,255,0.05)',
                              boxShadow: isActive ? `0 0 24px ${v.color}10` : 'none',
                            }}>
                            <div className="flex items-center justify-between">
                              <span className="text-2xl">{v.icon}</span>
                              {isActive && <span className="text-[7px] font-orbitron font-bold px-1.5 py-0.5 rounded-full"
                                style={{ background: `${v.color}20`, color: v.color }}>SELECTED</span>}
                            </div>
                            <div>
                              <div className="text-[10px] font-bold font-orbitron uppercase tracking-wider"
                                style={{ color: isActive ? v.color : '#fff' }}>{v.name}</div>
                              <div className="text-[9px] text-gray-500 font-mono mt-0.5">{v.sub}</div>
                            </div>
                            <p className="text-[9px] text-gray-500 leading-relaxed">{v.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* ── Step 2: Deployment Tier ── */}
                  <div className="mb-6 border-b border-white/5 pb-6">
                    <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-1 block">
                      Step 2 — Select Your Deployment Tier
                    </label>
                    <p className="text-[9px] text-gray-500 mb-4 font-mono leading-relaxed">
                      Choose your operational depth. You can upgrade tiers at any time — zones are additive.
                    </p>
                    <div className="grid grid-cols-3 gap-3">
                      {activeOSV.tiers.map(tier => {
                        const isActive = osTier === tier.id;
                        const price = priceType === 'local' ? tier.onetime
                          : cloudCycle === 'yearly' ? tier.cloudYearly
                          : cloudCycle === 'six_months' ? tier.cloudSixMonth
                          : tier.cloudMonthly;
                        return (
                          <button key={tier.id} onClick={() => setOsTier(tier.id as OSTierId)}
                            className="p-3 rounded-xl border flex flex-col gap-1.5 transition-all text-left"
                            style={{
                              background: isActive ? `${activeOSV.color}08` : 'rgba(0,0,0,0.4)',
                              borderColor: isActive ? `${activeOSV.color}50` : 'rgba(255,255,255,0.05)',
                              boxShadow: isActive ? `0 0 20px ${activeOSV.color}10` : 'none',
                            }}>
                            <div className="flex items-center justify-between">
                              <span className="text-xl">{tier.icon}</span>
                              {tier.badge && (
                                <span className="text-[7px] font-orbitron font-bold px-1.5 py-0.5 rounded-full"
                                  style={{ background: `${activeOSV.color}20`, color: activeOSV.color }}>{tier.badge}</span>
                              )}
                            </div>
                            <div className="text-[10px] font-bold font-orbitron uppercase tracking-wider mt-1"
                              style={{ color: isActive ? activeOSV.color : '#fff' }}>{tier.name}</div>
                            <div className="text-lg font-bold font-orbitron" style={{ color: isActive ? activeOSV.color : '#94a3b8' }}>
                              ${price.toLocaleString()}
                            </div>
                            <div className="text-[8px] text-gray-500 font-mono">
                              {tier.zones.length} zones · {priceType === 'local' ? 'one-time' : `/${cloudCycle === 'yearly' ? 'yr' : cloudCycle === 'six_months' ? '6mo' : 'mo'}`}
                            </div>
                            <p className="text-[9px] text-gray-500 leading-relaxed mt-1">{tier.desc}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Deployment model */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <button onClick={() => setPriceType('cloud')} className={`p-4 rounded-xl border flex flex-col items-start gap-1 transition-all text-left ${priceType === 'cloud' ? 'bg-cyan-500/10 border-cyan-400/50' : 'bg-black/40 border-white/5 hover:border-gray-500'}`}>
                      <span className="text-xs font-bold font-orbitron text-white">☁ CLOUD HOSTING</span>
                      <span className="text-[10px] text-gray-400">SaaS subscription. Monthly / 6-month / yearly billing.</span>
                    </button>
                    <button onClick={() => setPriceType('local')} className={`p-4 rounded-xl border flex flex-col items-start gap-1 transition-all text-left ${priceType === 'local' ? 'bg-pink-500/10 border-pink-500/50' : 'bg-black/40 border-white/5 hover:border-gray-500'}`}>
                      <span className="text-xs font-bold font-orbitron text-white">🖥 ON-PREMISES</span>
                      <span className="text-[10px] text-gray-400">Perpetual zone licenses. One-time buyout & install.</span>
                    </button>
                  </div>

                  {/* Billing cycle */}
                  {priceType === 'cloud' && (
                    <div className="mb-6 animate-in fade-in duration-200">
                      <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider mb-2 block">Billing Cycle</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[{ id: 'monthly', label: 'MONTHLY', note: 'Base price', save: '' }, { id: 'six_months', label: '6 MONTHS', note: 'Save 10%', save: '10%' }, { id: 'yearly', label: 'YEARLY', note: 'Save 20%', save: '20%' }].map(c => (
                          <button key={c.id} onClick={() => setCloudCycle(c.id as any)}
                            className={`py-2.5 rounded-lg border text-center flex flex-col items-center transition-all ${cloudCycle === c.id ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-300' : 'bg-black/40 border-white/5 text-gray-400'}`}>
                            <span className="text-xs font-orbitron font-bold">{c.label}</span>
                            <span className="text-[8px] font-mono mt-0.5">{c.note}</span>
                            {c.save && <span className="text-[7px] bg-emerald-500/20 text-emerald-400 px-1 rounded mt-0.5">{c.save} OFF</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Hardware */}
                  {priceType === 'local' && (
                    <div className="mb-6 grid grid-cols-1 @md:grid-cols-3 gap-4 border-b border-white/5 pb-6">
                      {[{ label: 'POS Terminals', price: 450, val: deviceTerminals, set: setDeviceTerminals }, { label: 'Biometric Scanners', price: 300, val: deviceScanners, set: setDeviceScanners }, { label: 'In-Room Tablets', price: 150, val: deviceTablets, set: setDeviceTablets }].map(hw => (
                        <div key={hw.label} className="flex flex-col gap-1.5">
                          <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">{hw.label} (${hw.price} ea)</label>
                          <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-2.5 py-1">
                            <button type="button" onClick={() => hw.set((v: number) => Math.max(v - 1, 0))} className="p-1.5 text-gray-400 hover:text-white"><Minus className="w-3.5 h-3.5" /></button>
                            <span className="flex-1 text-center text-xs font-bold text-white font-mono">{hw.val}</span>
                            <button type="button" onClick={() => hw.set((v: number) => v + 1)} className="p-1.5 text-gray-400 hover:text-white"><Plus className="w-3.5 h-3.5" /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* AGI Tokens */}
                  <div className="mb-6 border-b border-white/5 pb-6">
                    <div className="flex justify-between items-center mb-2">
                      <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">AGI Custom Dev Tokens ($500 ea)</label>
                      <span className="text-[9px] bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2 py-0.5 rounded font-orbitron font-bold">PRE-PAY CUSTOM CODE</span>
                    </div>
                    <p className="text-[10px] text-gray-400 mb-3">Pre-purchase tokens to submit custom feature requests. Our engineers write and deploy code directly into your kernel.</p>
                    <div className="flex items-center gap-2 bg-black/60 border border-white/10 rounded-xl px-4 py-1.5 max-w-[200px]">
                      <button type="button" onClick={() => setCustomTokens((v: number) => Math.max(v - 1, 0))} className="p-1.5 text-gray-400 hover:text-white"><Minus className="w-4 h-4" /></button>
                      <span className="flex-1 text-center text-sm font-bold text-white font-mono">{customTokens}</span>
                      <button type="button" onClick={() => setCustomTokens((v: number) => v + 1)} className="p-1.5 text-gray-400 hover:text-white"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>

                  {/* Market comparison */}
                  {zonesCount > 0 && (
                    <div className="mb-4 rounded-xl overflow-hidden" style={{ border: '1px solid rgba(0,242,255,0.15)', background: 'rgba(0,242,255,0.03)' }}>
                      <button onClick={() => setValueOpen(v => !v)} className="w-full flex items-center justify-between px-4 py-3 text-left">
                        <div className="flex items-center gap-2">
                          <TrendingUp size={14} style={{ color: '#00f2ff' }} />
                          <span className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">Sovereign Value Analysis</span>
                          <span className="text-[9px] px-2 py-0.5 rounded-full font-mono" style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981' }}>
                            Save ${Math.max(0, marketTotal - miracleMonthlyCost).toLocaleString()}/mo vs market
                          </span>
                        </div>
                        {valueOpen ? <ChevronUp size={12} className="text-slate-500" /> : <ChevronDown size={12} className="text-slate-500" />}
                      </button>
                      {valueOpen && (
                        <div className="px-4 pb-4 space-y-1">
                          {marketComparison.map((item, i) => (
                            <div key={i} className="flex justify-between text-[9px] font-mono">
                              <span className="text-slate-400">{item.name}</span>
                              <span className="text-slate-300">${item.price}/mo</span>
                            </div>
                          ))}
                          <div className="border-t pt-2 space-y-1" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                            <div className="flex justify-between text-[9px] font-mono">
                              <span className="text-slate-400">Market cost (separate vendors)</span>
                              <span className="text-red-400 line-through">${marketTotal.toLocaleString()}/mo</span>
                            </div>
                            <div className="flex justify-between text-[9px] font-mono">
                              <span className="text-slate-400">Miracle OS (your plan)</span>
                              <span className="text-cyan-400">${miracleMonthlyCost.toLocaleString()}/mo</span>
                            </div>
                            <div className="flex justify-between text-[10px] font-bold font-orbitron pt-1">
                              <span style={{ color: '#10b981' }}>YOU SAVE</span>
                              <span style={{ color: '#10b981' }}>${Math.max(0, marketTotal - miracleMonthlyCost).toLocaleString()}/mo ({marketTotal > 0 ? Math.round((1 - miracleMonthlyCost / marketTotal) * 100) : 0}% reduction)</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ── Zone Inspector (collapsed by default) ── */}
                  <div>
                    <button onClick={() => setOsShowZones(v => !v)}
                      className="flex items-center gap-2 text-[10px] font-orbitron uppercase tracking-wider transition-colors mb-3"
                      style={{ color: osShowZones ? activeOSV.color : '#64748b' }}>
                      <span className="text-[8px]">{osShowZones ? '▼' : '▶'}</span>
                      <span>{osShowZones ? 'Hide' : 'Inspect'} Included Zones</span>
                      <span className="font-mono text-gray-600 normal-case">({activeOSTierData.zones.length} zones in {activeOSTierData.name})</span>
                    </button>
                    {osShowZones && (
                      <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-2 animate-in fade-in duration-200">
                        <p className="text-[9px] text-gray-500 font-mono mb-3 leading-relaxed">
                          All zones below are included in your{' '}
                          <span style={{ color: activeOSV.color }}>{activeOSV.name} — {activeOSTierData.name}</span>{' '}
                          plan. Upgrade to Enterprise tier to unlock additional intelligence zones.
                        </p>
                        <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                          {activeOSTierData.zones.map((zoneId: string) => {
                            const zone = (ZONES_DATA || []).find((z: any) => z.id === zoneId);
                            if (!zone) return null;
                            return (
                              <div key={zoneId} className="flex items-start gap-3 p-2.5 rounded-lg"
                                style={{ background: 'rgba(0,0,0,0.3)', border: `1px solid ${activeOSV.color}15` }}>
                                <span className="text-[8px] font-mono shrink-0 mt-0.5 font-bold" style={{ color: activeOSV.color }}>{zone.code}</span>
                                <div className="flex flex-col min-w-0">
                                  <span className="text-[10px] font-bold font-orbitron text-white truncate">{zone.name}</span>
                                  <span className="text-[9px] text-gray-400 mt-0.5 line-clamp-1">{zone.pitch?.slice(0, 75)}…</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                        <a href={`${miracleBase}/visitor-tour`} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[9px] font-orbitron mt-3 transition-colors hover:opacity-80"
                          style={{ color: activeOSV.color }}>
                          Try Full Zone Demo →
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Addon products */}
                  <div className="bg-black/30 p-4 rounded-xl mt-4" style={{ border: '1px dashed rgba(249,115,22,0.35)' }}>
                    <div className="flex items-center gap-2 mb-3">
                      <Package size={13} style={{ color: '#f97316' }} />
                      <h4 className="text-xs font-orbitron font-bold uppercase tracking-wider" style={{ color: '#f97316' }}>Standalone Add-On Products</h4>
                      <span className="text-[8px] font-mono px-2 py-0.5 rounded-full" style={{ background: 'rgba(249,115,22,0.1)', color: '#f97316' }}>Sold Separately</span>
                    </div>
                    <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
                      {addonZoneObjects.map((zone: any) => {
                        const on = selectedAddons.has(zone.id);
                        return (
                          <label key={zone.id} className="flex items-start gap-3 p-3 rounded-lg border cursor-pointer select-none transition-all"
                            style={{ background: on ? 'rgba(249,115,22,0.05)' : 'rgba(0,0,0,0.4)', borderColor: on ? 'rgba(249,115,22,0.4)' : 'rgba(255,255,255,0.06)' }}>
                            <input type="checkbox" checked={on} onChange={() => toggleAddon(zone.id)} className="mt-0.5 rounded shrink-0" />
                            <div className="flex-1 min-w-0">
                              <span className="text-xs font-medium text-white truncate block">{zone.name}</span>
                              <p className="text-slate-500 text-[9px] line-clamp-1">{zone.pitch?.slice(0, 80)}…</p>
                              <span className="text-[9px] mt-1 inline-block" style={{ color: on ? '#f97316' : '#64748b' }}>
                                ${zone.cloudPrice}/mo cloud {zone.localPrice > 0 ? `· $${zone.localPrice.toLocaleString()} one-off` : ''}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </>
          )}

          {/* ── HMS Configurator ── */}
          {selectedProduct === 'hms' && (
            <HMSConfigurator
              hmsBillingCycle={hmsBillingCycle} setHmsBillingCycle={setHmsBillingCycle}
              hmsTier={hmsTier} setHmsTier={setHmsTier}
              hmsSelectedZones={hmsSelectedZones} setHmsSelectedZones={setHmsSelectedZones}
              hmsZones={hmsZones}
              hmsCustomMode={hmsCustomMode} setHmsCustomMode={setHmsCustomMode}
              getHmsTierPrice={getHmsTierPrice}
            />
          )}

          {/* ── POS Configurator ── */}
          {selectedProduct === 'pos' && (
            <POSConfigurator
              posBillingCycle={posBillingCycle} setPosBillingCycle={setPosBillingCycle}
              posTier={posTier} setPosTier={setPosTier}
              posSelectedModules={posSelectedModules} setPosSelectedModules={setPosSelectedModules}
              posZones={posZones}
              posCustomMode={posCustomMode} setPosCustomMode={setPosCustomMode}
              getPosTierPrice={getPosTierPrice}
            />
          )}
        </div>

        {/* ══════════════ RIGHT: Premium Checkout Portal ══════════════ */}
        <div className="@xl:col-span-5 sticky top-4 flex flex-col gap-4">

          {/* ── ORDER SUMMARY CARD ── */}
          <div className="rounded-2xl overflow-hidden" style={{ border: `1px solid ${accent.border}`, background: isLight ? 'rgba(255,255,255,0.95)' : 'rgba(8,12,20,0.95)' }}>

            {/* Secure header */}
            <div className="px-5 py-3.5 flex items-center justify-between"
              style={{ background: isLight ? `linear-gradient(90deg, rgba(248,250,252,1), rgba(241,245,249,1))` : `linear-gradient(90deg, rgba(8,12,24,1), rgba(16,24,40,1))`, borderBottom: isLight ? '1px solid rgba(15,23,42,0.08)' : '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: accent.bg, border: `1px solid ${accent.border}` }}>
                  <Lock className="w-3.5 h-3.5" style={{ color: accent.color }} />
                </div>
                <div>
                  <div className="text-xs font-bold font-orbitron text-white tracking-wide">Secure Checkout</div>
                  <div className="text-[9px] font-mono text-gray-500">256-bit SSL · PCI DSS Compliant</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono text-emerald-400">SECURED</span>
              </div>
            </div>

            {/* Product + price block */}
            <div className="px-5 py-4" style={{ borderBottom: isLight ? '1px solid rgba(15,23,42,0.08)' : '1px solid rgba(255,255,255,0.05)' }}>
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex-1">
                  <div className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest mb-1">Your Order</div>
                  <div className="text-base font-bold font-orbitron" style={{ color: accent.color }}>{productLabel}</div>
                  <div className="text-[10px] text-gray-400 font-mono capitalize mt-0.5">{tierLabel}</div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest mb-1">Sold by</div>
                  <div className="text-[10px] font-bold text-white">Vigilant IT Solution</div>
                  <div className="text-[9px] text-gray-500">vigilantitsolution.com</div>
                </div>
              </div>

              {/* Line items */}
              <div className="space-y-2 py-3 border-t border-b" style={{ borderColor: isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.05)' }}>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-gray-400">{productLabel} — {tierLabel}</span>
                  <span className="text-[11px] font-mono text-white">${netAmount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[11px] text-gray-500">VAT ({(VAT * 100).toFixed(0)}%)</span>
                  <span className="text-[11px] font-mono text-gray-400">${vatAmount.toLocaleString()}</span>
                </div>
                {selectedProduct === 'os' && priceType === 'cloud' && cloudCycle !== 'monthly' && (
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-emerald-500">Effective monthly rate</span>
                    <span className="text-[10px] font-mono text-emerald-400">${miracleMonthlyCost.toLocaleString()}/mo</span>
                  </div>
                )}
              </div>

              {/* Grand total */}
              <div className="flex justify-between items-center mt-3">
                <span className="text-sm font-bold font-orbitron text-white uppercase tracking-wide">Total Due</span>
                <div className="text-right">
                  <div className="text-2xl font-black font-orbitron" style={{ color: accent.color }}>
                    ${grandTotal.toLocaleString()}
                  </div>
                  <div className="text-[9px] text-gray-500 font-mono">USD · incl. VAT</div>
                </div>
              </div>
            </div>

            {/* Journey + Portal (collapsible) */}
            <div className="px-5 py-3" style={{ borderBottom: isLight ? '1px solid rgba(15,23,42,0.08)' : '1px solid rgba(255,255,255,0.05)' }}>
              <PurchaseJourney product={selectedProduct} />
              <ClientPortalPreview setActiveTab={setActiveTab} />
            </div>

            {/* ── CHECKOUT SECTION ── */}
            <div className="px-5 pb-5">
              {!checkoutOpen && !submitted && (
                <button onClick={() => setCheckoutOpen(true)}
                  className="w-full py-3.5 rounded-xl font-orbitron font-black text-sm uppercase tracking-widest transition-all mt-4 hover:scale-[1.01] active:scale-[0.99]"
                  style={{
                    background: `linear-gradient(135deg, ${accent.color} 0%, ${selectedProduct === 'hms' ? '#06b6d4' : selectedProduct === 'pos' ? '#f97316' : '#7c3aed'} 100%)`,
                    color: '#000',
                    boxShadow: `0 8px 32px ${accent.glow}`,
                  }}>
                  Continue to Purchase →
                </button>
              )}

              {checkoutOpen && !submitted && (
                <form onSubmit={handleCheckout} className="animate-in fade-in duration-300 pt-4 space-y-4">

                  {/* Contact info */}
                  <div>
                    <div className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black" style={{ background: accent.bg, color: accent.color, border: `1px solid ${accent.border}` }}>1</span>
                      Contact Information
                    </div>
                    <div className="space-y-2.5">
                      {[
                        { label: 'Full Name', placeholder: 'John Smith', val: chkName, set: setChkName, required: true, type: 'text' },
                        { label: 'Business Email', placeholder: 'john@company.com', val: chkEmail, set: setChkEmail, required: true, type: 'email' },
                        { label: 'Company / Hospital / Practice', placeholder: 'Acme Corp Ltd.', val: chkCompany, set: setChkCompany, required: true, type: 'text' },
                        { label: 'Phone / WhatsApp', placeholder: '+1 555 000 0000', val: chkPhone, set: setChkPhone, required: true, type: 'tel' },
                      ].map(f => (
                        <div key={f.label}>
                          <label className="block text-[9px] font-semibold text-gray-400 mb-1">
                            {f.label} {f.required && <span className="text-rose-400">*</span>}
                          </label>
                          <input required={f.required} type={f.type} value={f.val} placeholder={f.placeholder}
                            onChange={e => f.set(e.target.value)}
                            className="w-full rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-gray-600 transition-all focus:outline-none"
                            style={{ background: isLight ? 'rgba(15,23,42,0.03)' : 'rgba(255,255,255,0.04)', border: isLight ? '1px solid rgba(15,23,42,0.1)' : '1px solid rgba(255,255,255,0.1)' }}
                            onFocus={e => { e.currentTarget.style.border = `1px solid ${accent.border}`; e.currentTarget.style.boxShadow = `0 0 0 3px ${accent.bg}`; }}
                            onBlur={e => { e.currentTarget.style.border = '1px solid rgba(255,255,255,0.1)'; e.currentTarget.style.boxShadow = 'none'; }}
                          />
                        </div>
                      ))}
                      {/* Optional fields (collapsed row) */}
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: 'Employees', placeholder: '50–200', val: chkEmployees, set: setChkEmployees },
                          { label: 'VAT / Tax No.', placeholder: 'Optional', val: chkVatNo, set: setChkVatNo },
                        ].map(f => (
                          <div key={f.label}>
                            <label className="block text-[9px] font-semibold text-gray-500 mb-1">{f.label}</label>
                            <input value={f.val} placeholder={f.placeholder}
                              onChange={e => f.set(e.target.value)}
                              className="w-full rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none"
                              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Payment Method */}
                  <div>
                    <div className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black" style={{ background: accent.bg, color: accent.color, border: `1px solid ${accent.border}` }}>2</span>
                      Payment Method
                    </div>

                    <div className="space-y-2">
                      {/* Card Payment */}
                      {stripeConfigured && (
                        <div className="rounded-xl border overflow-hidden transition-all"
                          style={{ border: paymentMethod === 'card' ? `1px solid ${accent.border}` : '1px solid rgba(255,255,255,0.07)', background: paymentMethod === 'card' ? accent.bg : 'rgba(255,255,255,0.02)' }}>
                          <button type="button" onClick={() => setPaymentMethod('card')}
                            className="w-full flex items-center justify-between px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all`}
                                style={{ borderColor: paymentMethod === 'card' ? accent.color : 'rgba(255,255,255,0.2)' }}>
                                {paymentMethod === 'card' && <div className="w-2 h-2 rounded-full" style={{ background: accent.color }} />}
                              </div>
                              <div className="text-left">
                                <div className="text-[11px] font-semibold text-white">Pay by Card</div>
                                <div className="text-[9px] text-gray-500">Securely processed by Stripe</div>
                              </div>
                            </div>
                            <CardBrandIcons />
                          </button>
                        </div>
                      )}

                      {/* WhatsApp / Manual */}
                      <div className="rounded-xl border overflow-hidden transition-all"
                        style={{ border: paymentMethod === 'whatsapp' ? '1px solid rgba(37,211,102,0.4)' : '1px solid rgba(255,255,255,0.07)', background: paymentMethod === 'whatsapp' ? 'rgba(37,211,102,0.05)' : 'rgba(255,255,255,0.02)' }}>
                        <button type="button" onClick={() => setPaymentMethod('whatsapp')}
                          className="w-full flex items-center gap-3 px-4 py-3">
                          <div className="w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all shrink-0"
                            style={{ borderColor: paymentMethod === 'whatsapp' ? '#25d366' : 'rgba(255,255,255,0.2)' }}>
                            {paymentMethod === 'whatsapp' && <div className="w-2 h-2 rounded-full bg-[#25d366]" />}
                          </div>
                          <div className="text-left">
                            <div className="text-[11px] font-semibold text-white">WhatsApp / Wire Transfer</div>
                            <div className="text-[9px] text-gray-500">Send order request · bank transfer also accepted</div>
                          </div>
                          <svg className="ml-auto" viewBox="0 0 24 24" width="20" height="20" fill="#25d366">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.116 1.527 5.845L.057 23.886a.5.5 0 0 0 .611.61l6.101-1.559A11.945 11.945 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-4.97-1.352l-.356-.21-3.692.944.98-3.585-.232-.37A9.818 9.818 0 0 1 12 2.182c5.42 0 9.818 4.398 9.818 9.818S17.42 21.818 12 21.818z"/>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Terms & Conditions */}
                  <div>
                    <div className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-black" style={{ background: accent.bg, color: accent.color, border: `1px solid ${accent.border}` }}>3</span>
                      Legal Agreement
                    </div>

                    {tcAccepted ? (
                      <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl" style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.25)' }}>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span className="text-[10px] text-emerald-400 font-medium">Terms & Conditions accepted</span>
                        <button type="button" onClick={() => setTcAccepted(false)} className="ml-auto text-[9px] text-gray-500 hover:text-gray-400">Change</button>
                      </div>
                    ) : (
                      <button type="button" onClick={() => setShowTermsModal(true)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl border transition-all hover:brightness-110 text-left"
                        style={{ borderColor: 'rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.02)' }}>
                        <ScrollText className="w-4 h-4 text-gray-400 shrink-0" />
                        <div>
                          <div className="text-[10px] font-semibold text-white">Read & Accept Terms</div>
                          <div className="text-[9px] text-gray-500">SLA · Refund Policy · Data Agreement · Support Commitment</div>
                        </div>
                        <ChevronRight className="w-3.5 h-3.5 text-gray-600 ml-auto" />
                      </button>
                    )}
                  </div>

                  {/* Error */}
                  {stripeError && (
                    <div className="flex items-center gap-2 text-rose-400 text-[10px] bg-rose-950/30 border border-rose-500/20 px-3 py-2.5 rounded-lg">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {stripeError}
                    </div>
                  )}

                  {/* CTA Button */}
                  <div className="pt-1">
                    {paymentMethod === 'card' && stripeConfigured ? (
                      <button type="button" onClick={handleStripeCheckout}
                        disabled={stripeLoading || !tcAccepted}
                        className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.99]"
                        style={{
                          background: tcAccepted ? `linear-gradient(135deg, ${accent.color}, ${selectedProduct === 'hms' ? '#06b6d4' : selectedProduct === 'pos' ? '#f97316' : '#7c3aed'})` : 'rgba(30,41,59,1)',
                          color: tcAccepted ? '#000' : '#475569',
                          boxShadow: tcAccepted ? `0 8px 32px ${accent.glow}` : 'none',
                        }}>
                        {stripeLoading
                          ? <><Loader2 className="w-4 h-4 animate-spin" /> Processing...</>
                          : <><Lock className="w-4 h-4" /> Pay ${grandTotal.toLocaleString()} Securely</>}
                      </button>
                    ) : (
                      <button type="submit" disabled={!tcAccepted}
                        className="w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2.5 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.01]"
                        style={{
                          background: tcAccepted ? 'linear-gradient(135deg,#25d366,#128C7E)' : 'rgba(30,41,59,1)',
                          color: tcAccepted ? '#fff' : '#475569',
                          boxShadow: tcAccepted ? '0 8px 32px rgba(37,211,102,0.2)' : 'none',
                        }}>
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
                        </svg>
                        Send Order via WhatsApp
                      </button>
                    )}

                    {/* Trust strip */}
                    <div className="flex items-center justify-center gap-4 mt-3">
                      <div className="flex items-center gap-1 text-[9px] text-gray-600">
                        <ShieldCheck className="w-3 h-3 text-gray-600" /> SSL Secured
                      </div>
                      <div className="w-px h-3 bg-gray-800" />
                      <div className="flex items-center gap-1 text-[9px] text-gray-600">
                        <CheckCircle2 className="w-3 h-3 text-gray-600" /> 7-Day Refund
                      </div>
                      <div className="w-px h-3 bg-gray-800" />
                      <div className="flex items-center gap-1 text-[9px] text-gray-600">
                        <Lock className="w-3 h-3 text-gray-600" /> Data Protected
                      </div>
                    </div>
                  </div>
                </form>
              )}

              {submitted && (
                <div className="text-center py-8 animate-in fade-in duration-500">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{ background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)' }}>
                    <CheckCircle2 className="w-8 h-8 text-emerald-400" />
                  </div>
                  <h3 className="font-orbitron font-bold text-white text-base mb-2">Order Confirmed</h3>
                  <p className="text-[10px] text-gray-400 leading-relaxed mb-1">Ref: <span className="font-mono text-white">{invoiceRef}</span></p>
                  <p className="text-[10px] text-gray-400 leading-relaxed mb-5">
                    Order sent. Our team will contact you within 2 hours.<br />
                    Client Portal credentials emailed within 24 hours of payment.
                  </p>
                  <button onClick={() => setActiveTab?.('client')}
                    className="px-6 py-2.5 rounded-lg font-orbitron font-bold text-xs uppercase tracking-wider transition-all"
                    style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.3)' }}>
                    Open Client Portal →
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
