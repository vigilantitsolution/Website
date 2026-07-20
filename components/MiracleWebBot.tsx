'use client';
// ============================================================
// MIRACLE AI — WEBSITE SOVEREIGN ADVISOR v1.0
// "Same Flame. Same Brand. Website Sales Intelligence."
//
// Floating Miracle AI orb for vigilantitsolution.com
// - Same visual identity as MiracleBot.tsx in Miracle OS
// - Gemini-powered with website-specific system prompt
// - Rich markdown responses: tables, emojis, links
// - Zero hallucination: unknown → honest + WhatsApp link
// - Does NOT touch existing price plans, login, or register
// ============================================================

import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

// ─── Types ────────────────────────────────────────────────────────────────────
interface Message {
  role: 'user' | 'assistant';
  content: string;
  displayContent?: string;
  id: string;
}

// ─── Suggested Prompts (shown at start) ───────────────────────────────────────
const SUGGESTED_PROMPTS = [
  { label: '🏨 Complete HMS Solution', text: 'I need a complete Hotel Management System (HMS) with OTA sync and Front Desk.' },
  { label: '🛒 Ecommerce & Delivery', text: 'Tell me about Ecommerce online storefronts and Delivery logistics.' },
  { label: '👨‍⚕️ Online Doctor Solution', text: 'How does your Online Doctor Solution handle telemedicine and clinical appointments?' },
  { label: '💊 Pharmacy Inventory', text: 'Explain Pharmacy Inventory with batch tracking and expiration dates.' },
  { label: '🍽️ Restaurant & POS', text: 'I run a Restaurant. How does your POS and BOM inventory work?' },
  { label: '🏢 Corporate ERP', text: 'Show me your Corporate ERP solutions with AGI Master Ledger.' }
];

// ─── Flame SVG (same as Miracle OS identity) ─────────────────────────────────
function MiracleFlame({ size = 28, animate = true }: { size?: number; animate?: boolean }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {animate && (
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes flameBreathe {
            0%, 100% {
              filter: drop-shadow(0 0 6px #00f2ff) drop-shadow(0 0 15px rgba(0,242,255,0.35));
              transform: scale(0.98);
              opacity: 0.9;
            }
            50% {
              filter: drop-shadow(0 0 12px #00f2ff) drop-shadow(0 0 28px rgba(0,242,255,0.6));
              transform: scale(1.04);
              opacity: 1;
            }
          }
          .miracle-breathing-flame {
            animation: flameBreathe 3s ease-in-out infinite;
          }
        `}} />
      )}
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={animate ? "miracle-breathing-flame" : ""}
      >
        <defs>
          <linearGradient id="wbFlame1" x1="20" y1="30" x2="20" y2="5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f2ff" />
            <stop offset="45%" stopColor="#9D00FF" />
            <stop offset="100%" stopColor="#ff007f" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="wbFlame2" x1="20" y1="27.5" x2="20" y2="12" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00f2ff" opacity="0.9" />
            <stop offset="100%" stopColor="#ffffff" opacity="0.85" />
          </linearGradient>
        </defs>
        {/* Candle body */}
        <rect x="16" y="34" width="8" height="12" rx="1.5" fill="rgba(255,255,255,0.3)" stroke="rgba(0,242,255,0.4)" strokeWidth="0.75" />
        {/* Candle wick */}
        <line x1="20" y1="34" x2="20" y2="28" stroke="rgba(255,255,255,0.6)" strokeWidth="1" strokeLinecap="round" />
        {/* Outer flame */}
        <path
          d="M20 5 C20 5, 27 15, 27 22 C27 26.5 23.8 30 20 30 C16.2 30 13 26.5 13 22 C13 15, 20 5, 20 5Z"
          fill="url(#wbFlame1)"
          opacity="0.95"
        />
        {/* Inner core */}
        <path
          d="M20 12 C20 12, 24.5 18, 24.5 22.5 C24.5 25.5 22.5 27.5 20 27.5 C17.5 27.5 15.5 25.5 15.5 22.5 C15.5 18, 20 12, 20 12Z"
          fill="url(#wbFlame2)"
          opacity="0.85"
        />
        {/* Spark center */}
        <circle cx="20" cy="21" r="2.5" fill="white" opacity="0.9" />
      </svg>
    </div>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────
function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      <MiracleFlame size={16} animate={false} />
      <div className="flex gap-1 ml-2">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-cyan-400"
            style={{
              animation: `miraiPulse 1.2s ease-in-out ${i * 0.2}s infinite`,
            }}
          />
        ))}
      </div>
      <span className="text-[10px] text-cyan-400/60 font-mono ml-1">analyzing...</span>
    </div>
  );
}

// ─── Rich Markdown Renderer ───────────────────────────────────────────────────
function MiracleMarkdown({ content, onNavigate }: { content: string; onNavigate?: (tab: string) => void }) {
  const hasDemoCta = content.includes('[DEMO_REGISTRATION_CTA]');
  const hasCheckoutCta = content.includes('[CUSTOM_DEMO_CHECKOUT]');
  
  const cleanContent = content
    .replace(/\[DEMO_REGISTRATION_CTA\]/g, '')
    .replace(/\[CUSTOM_DEMO_CHECKOUT\]/g, '');

  return (
    <div className="text-gray-200">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
        // Tables — styled with sovereign neon look
        table: ({ children }) => (
          <div className="overflow-x-auto my-3 rounded-xl border border-cyan-400/20">
            <table className="w-full text-[11px] border-collapse">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-cyan-500/10 text-cyan-300">{children}</thead>
        ),
        th: ({ children }) => (
          <th className="px-3 py-2 text-left font-bold border-b border-cyan-400/20 font-mono tracking-wide whitespace-nowrap">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-3 py-2 border-b border-white/5 text-gray-200 leading-snug">
            {children}
          </td>
        ),
        tr: ({ children }) => (
          <tr className="hover:bg-white/5 transition-colors">{children}</tr>
        ),
        // Links — open in new tab, neon styled
        a: ({ href, children }) => {
          if (href?.includes('wa.me')) {
            return (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 my-1 bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-bold text-[11px] rounded-lg border border-[#25D366]/30 transition-all no-underline font-mono uppercase tracking-wide"
              >
                <span>💬</span>
                {children}
              </a>
            );
          }
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2 decoration-cyan-400/40 hover:decoration-cyan-300 transition-colors"
            >
              {children}
            </a>
          );
        },
        // Paragraphs
        p: ({ children }) => (
          <p className="text-gray-200 text-[12px] leading-relaxed mb-2">{children}</p>
        ),
        // Bold
        strong: ({ children }) => (
          <strong className="text-white font-bold">{children}</strong>
        ),
        // Headings
        h1: ({ children }) => (
          <h1 className="text-cyan-400 font-bold text-[14px] mb-2 mt-3 font-mono tracking-wide">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-cyan-300 font-bold text-[13px] mb-2 mt-3 font-mono">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-cyan-200 font-semibold text-[12px] mb-1 mt-2">{children}</h3>
        ),
        // Lists
        ul: ({ children }) => (
          <ul className="list-none space-y-1 mb-2">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside space-y-1 mb-2 text-gray-200 text-[12px]">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="flex items-start gap-2 text-[12px] text-gray-200">
            <span className="text-cyan-400 mt-0.5 shrink-0">›</span>
            <span>{children}</span>
          </li>
        ),
        // Code
        code: ({ children, className }) => {
          const isBlock = className?.includes('language-');
          return isBlock ? (
            <pre className="bg-black/40 border border-cyan-400/10 rounded-lg p-3 text-[10px] font-mono text-cyan-300 overflow-x-auto my-2">
              <code>{children}</code>
            </pre>
          ) : (
            <code className="bg-white/10 text-cyan-300 rounded px-1 py-0.5 text-[10px] font-mono">{children}</code>
          );
        },
        // Blockquote — used for warnings/notes
        blockquote: ({ children }) => (
          <blockquote className="border-l-2 border-amber-400/50 pl-3 my-2 text-amber-200/80 text-[11px] italic">
            {children}
          </blockquote>
        ),
        // Horizontal rule
        hr: () => <hr className="border-white/10 my-3" />,
      }}
    >
      {cleanContent}
    </ReactMarkdown>
      {hasDemoCta && (
        <div className="mt-2 p-3 bg-cyan-900/20 border border-cyan-400/30 rounded-xl flex flex-col items-center text-center gap-2">
          <h4 className="text-cyan-400 font-bold text-[12px] uppercase tracking-wider">Unlock Live Demo</h4>
          <p className="text-gray-300 text-[10px]">Create an AGI Command Account to explore this solution in real-time.</p>
          <button 
            onClick={() => onNavigate && onNavigate('demo')}
            className="px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black text-[11px] font-bold rounded-lg transition-all uppercase tracking-wide w-full shadow-[0_0_15px_rgba(0,242,255,0.3)]"
          >
            Register for Demo Access
          </button>
        </div>
      )}
      {hasCheckoutCta && (
        <div className="mt-2 p-3 bg-amber-900/20 border border-amber-400/30 rounded-xl flex flex-col items-center text-center gap-2 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-400 to-orange-500"></div>
          <h4 className="text-amber-400 font-bold text-[12px] uppercase tracking-wider">Custom Plan Approved</h4>
          <p className="text-gray-300 text-[10px]">We will build a custom interactive Demo UI of this exact plan for your unique industry in 48 hours.</p>
          <div className="text-white font-mono text-lg font-bold my-1">$19.99</div>
          <button 
            onClick={() => window.open('https://wa.me/8801711477509?text=Hi,%20I%20have%20approved%20my%20Custom%20Demo%20Plan.%20I%20am%20ready%20to%20proceed%20with%20the%20$19.99%20payment%20and%20build.', '_blank')}
            className="px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-white text-[11px] font-bold rounded-lg transition-all uppercase tracking-wide w-full shadow-[0_0_15px_rgba(245,158,11,0.4)]"
          >
            Proceed to Secure Checkout
          </button>
          <span className="text-[8px] text-gray-500 uppercase">Powered by Stripe / SSLCommerz</span>
        </div>
      )}
    </div>
  );
}

// ─── Lead Capture State Interface ────────────────────────────────────────────
interface LeadData {
  visitor_name: string;
  whatsapp: string;
  enterprise_name: string;
  business_type: string;
  recommended_zones: string[];
  conversation_summary: string;
}

interface TourResult {
  tour_url: string;
  visitor_name: string;
  lead_id: number | null;
}

// ─── Appointment Slot Picker ──────────────────────────────────────────────────
function AppointmentPicker({ leadId, phone, visitorName, enterpriseName, zones, onBooked }: {
  leadId: number | null;
  phone: string;
  visitorName: string;
  enterpriseName: string;
  zones: string[];
  onBooked: (slotLabel: string) => void;
}) {
  const [booking, setBooking] = useState(false);
  const [booked, setBooked] = useState(false);

  const book = async (slot: string, label: string) => {
    setBooking(true);
    try {
      await fetch('/api/miracle-advisor/book-appointment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead_id: leadId || 0,
          appointment_slot: slot,
          phone,
          visitor_name: visitorName,
          enterprise_name: enterpriseName,
          recommended_zones: JSON.stringify(zones),
        }),
      });
    } catch { /* Non-critical */ }
    setBooked(true);
    setBooking(false);
    onBooked(label);
  };

  if (booked) return null;

  return (
    <div style={{
      background: 'rgba(212,175,55,0.06)', border: '1px solid rgba(212,175,55,0.2)',
      borderRadius: 14, padding: '12px 14px', marginTop: 8,
    }}>
      <p className="text-[10px] text-amber-400 font-mono tracking-widest mb-3">📅 BOOK A LIVE CALL WITH OUR ENGINEER</p>
      <div className="flex gap-2 flex-wrap">
        {[{slot:'NOW',label:'Within 5 min'},{slot:'30_MIN',label:'In 30 minutes'},{slot:'1_HOUR',label:'In 1 hour'}].map(s => (
          <button key={s.slot} disabled={booking}
            onClick={() => book(s.slot, s.label)}
            className="text-[10px] font-mono px-3 py-1.5 rounded-lg border transition-all"
            style={{ background: 'rgba(212,175,55,0.1)', borderColor: 'rgba(212,175,55,0.3)', color: '#fbbf24' }}
          >
            {booking ? '...' : s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Lead Capture Form ────────────────────────────────────────────────────────
function LeadCaptureForm({ onCaptured, zones, businessType, conversationSummary }: {
  onCaptured: (result: TourResult) => void;
  zones: string[];
  businessType: string;
  conversationSummary: string;
}) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [enterprise, setEnterprise] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) { setError('Name and WhatsApp are required'); return; }
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/miracle-advisor/capture-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitor_name: name.trim(),
          whatsapp: whatsapp.trim(),
          enterprise_name: enterprise.trim() || 'Not specified',
          business_type: businessType,
          recommended_zones: zones,
          conversation_summary: conversationSummary,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Lead capture failed');
      onCaptured({ tour_url: data.tour_url, visitor_name: data.visitor_name, lead_id: data.lead_id });
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(0,242,255,0.06) 0%, rgba(157,0,255,0.04) 100%)',
      border: '1px solid rgba(0,242,255,0.2)', borderRadius: 16, padding: '16px',
      marginTop: 8,
    }}>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">🚀</span>
        <p className="text-[11px] text-cyan-300 font-bold font-mono tracking-wide">
          TAKE A LIVE GUIDED TOUR OF MIRACLE OS
        </p>
      </div>
      <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
        I'll walk you through your recommended zones personally inside the live system. Just enter your details and I'll prepare your session.
      </p>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text" value={name} onChange={e => setName(e.target.value)}
          placeholder="Your name" required
          className="w-full bg-black/40 border border-white/10 focus:border-cyan-400/40 rounded-xl px-3 py-2 text-[11px] text-white placeholder-gray-600 outline-none"
        />
        <input
          type="text" value={enterprise} onChange={e => setEnterprise(e.target.value)}
          placeholder="Enterprise / Company name (optional)"
          className="w-full bg-black/40 border border-white/10 focus:border-cyan-400/40 rounded-xl px-3 py-2 text-[11px] text-white placeholder-gray-600 outline-none"
        />
        <input
          type="tel" value={whatsapp} onChange={e => setWhatsapp(e.target.value)}
          placeholder="WhatsApp number (e.g. +8801711477509)" required
          className="w-full bg-black/40 border border-white/10 focus:border-cyan-400/40 rounded-xl px-3 py-2 text-[11px] text-white placeholder-gray-600 outline-none"
        />
        {error && <p className="text-[10px] text-red-400">{error}</p>}
        <button
          type="submit" disabled={loading}
          className="w-full py-2.5 rounded-xl text-[11px] font-bold font-mono tracking-widest transition-all"
          style={{
            background: loading ? 'rgba(0,242,255,0.1)' : 'linear-gradient(135deg, rgba(0,242,255,0.8), rgba(0,180,220,0.9))',
            color: loading ? 'rgba(0,242,255,0.5)' : '#04040e',
            border: '1px solid rgba(0,242,255,0.3)',
          }}
        >
          {loading ? 'PREPARING YOUR TOUR...' : '⚡ LAUNCH MY GUIDED TOUR'}
        </button>
      </form>
    </div>
  );
}

// ─── Tour Ready Panel ─────────────────────────────────────────────────────────
function TourReadyPanel({ result, zones, onBookAppointment }: {
  result: TourResult;
  zones: string[];
  onBookAppointment: () => void;
}) {
  return (
    <div style={{
      background: 'linear-gradient(135deg, rgba(57,255,20,0.06) 0%, rgba(0,242,255,0.04) 100%)',
      border: '1px solid rgba(57,255,20,0.25)', borderRadius: 16, padding: '16px', marginTop: 8,
    }}>
      <p className="text-[11px] text-emerald-400 font-bold font-mono tracking-wide mb-2">
        ✅ YOUR GUIDED TOUR IS READY, {result.visitor_name.toUpperCase()}!
      </p>
      <p className="text-[10px] text-gray-400 mb-3 leading-relaxed">
        Miracle AI is fully briefed on your needs. Click below to enter Miracle OS — I'll greet you by name and walk you through each zone.
      </p>
      <a
        href={result.tour_url} target="_blank" rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl text-[11px] font-bold font-mono tracking-widest mb-2 transition-all hover:opacity-90"
        style={{
          background: 'linear-gradient(135deg, rgba(57,255,20,0.8), rgba(0,242,255,0.7))',
          color: '#04040e',
        }}
      >
        🔥 ENTER MIRACLE OS — START TOUR
      </a>
      <button
        onClick={onBookAppointment}
        className="w-full py-2 rounded-xl text-[10px] font-mono tracking-widest transition-all"
        style={{ background: 'rgba(212,175,55,0.08)', border: '1px solid rgba(212,175,55,0.2)', color: '#fbbf24' }}
      >
        📅 PREFER A LIVE CALL? BOOK WITH OUR ENGINEER
      </button>
    </div>
  );
}

// ─── Main Bot Component ───────────────────────────────────────────────────────
export default function MiracleWebBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const [orbPulse, setOrbPulse] = useState(true);
  // ── Lead capture states ─────────────────────────────────────────────────────
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [tourResult, setTourResult] = useState<TourResult | null>(null);
  const [showAppointment, setShowAppointment] = useState(false);
  const [capturedZones, setCapturedZones] = useState<string[]>([]);
  const [capturedBusinessType, setCapturedBusinessType] = useState('');
  const [leadId, setLeadId] = useState<number | null>(null);
  const [capturedPhone, setCapturedPhone] = useState('');
  const [capturedName, setCapturedName] = useState('');
  const [capturedEnterprise, setCapturedEnterprise] = useState('');
  // ── STT (Voice Input) state ─────────────────────────────────────────────────────
  const [isListening, setIsListening] = useState(false);
  const [sttSupported, setSttSupported] = useState(false);
  const [showROI, setShowROI] = useState(false);
  const [dragPos, setDragPos] = useState<{x:number;y:number}|null>(null);
  const [candlePos, setCandlePos] = useState<{x:number;y:number}|null>(null);
  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);
  const candleRef = useRef<HTMLDivElement>(null);
  // Panel drag refs
  const dragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  // Candle drag refs
  const candleDragging = useRef(false);
  const candleDragOffset = useRef({ x: 0, y: 0 });
  const candleHasMoved = useRef(false);

  const [isMuted, setIsMuted] = useState(true);
  const isMutedRef = useRef(true);

  const activeSpeechState = useRef<{
    currentIndex: number;
    chunks: string[];
    keepAliveId: any;
  }>({ currentIndex: 0, chunks: [], keepAliveId: null });

  // Sync isMuted state to ref and cancel active speech when muted
  useEffect(() => {
    isMutedRef.current = isMuted;
    if (isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
      if (activeSpeechState.current.keepAliveId) {
        clearInterval(activeSpeechState.current.keepAliveId);
        activeSpeechState.current.keepAliveId = null;
      }
    }
  }, [isMuted]);

  // ── CONFIDENT & ENTHUSIASTIC BRITISH SPEECH ENGINE ─────────────────────────
  const speakResponse = useCallback((text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    // Clear any active speech and keep-alive timers
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {}
    if (activeSpeechState.current.keepAliveId) {
      clearInterval(activeSpeechState.current.keepAliveId);
      activeSpeechState.current.keepAliveId = null;
    }

    if (isMutedRef.current) return;

    // Clean text for speech — strip markdown and tags
    const clean = text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // [text](url) → text
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/#+\s/g, '')
      .replace(/`.*?`/g, '')
      .replace(/!\[.*?\]\(.*?\)/g, '')
      .replace(/\|.*?\|/g, '')
      .replace(/⚠️|🚀|💰|🏗️|🗂️|🔗|👋|✅|❌|🎤|🧠|📊/g, '')
      .replace(/Miracle OS/gi, 'Miracle Oh Ess')
      .replace(/\bAGI\b/g, 'Artificial General Intelligence')
      .replace(/\bAI\b/g, 'A I')
      .replace(/Z-(\d{2})/gi, 'Zone $1')
      .replace(/\.\.\.+/g, ', ')
      .replace(/\n+/g, '. ')
      .replace(/ +/g, ' ')
      .trim();

    if (!clean) return;

    // Split on sentence-ending punctuation. Sub-chunk anything > 140 chars at commas.
    const rawChunks = clean.match(/[^.?!;:]+[.?!;:]+|\s*[^.?!;:]+$/g) || [clean];
    const chunks: string[] = [];
    rawChunks.forEach(chunk => {
      const trimmed = chunk.trim();
      if (!trimmed) return;
      if (trimmed.length > 140) {
        const subChunks = trimmed.split(/(?<=,)\s*/);
        chunks.push(...subChunks.map(s => s.trim()).filter(c => c.length > 2));
      } else if (trimmed.length > 2) {
        chunks.push(trimmed);
      }
    });

    const filteredChunks = chunks.filter(c => c.length > 0);
    if (filteredChunks.length === 0) return;

    // Get the best British voice
    const voices = window.speechSynthesis.getVoices();
    let selectedVoice: SpeechSynthesisVoice | null = null;
    if (voices?.length > 0) {
      const britishVoices = voices.filter(v => {
        const nameLower = v.name.toLowerCase();
        const langLower = v.lang.toLowerCase().replace('_', '-');
        return langLower.startsWith('en-gb') || 
               nameLower.includes('uk english') || 
               nameLower.includes('united kingdom') ||
               nameLower.includes('great britain') ||
               (langLower.startsWith('en') && nameLower.includes('gb'));
      });
      if (britishVoices.length > 0) {
        const priorityKeywords = [
          'sonia', 'ryan', 'libby', 'oliver', 'natural', 'google', 
          'george', 'hazel', 'susan', 'daniel', 'arthur', 'kate', 'serena'
        ];
        for (const kw of priorityKeywords) {
          const found = britishVoices.find(v => v.name.toLowerCase().includes(kw));
          if (found) { selectedVoice = found; break; }
        }
        if (!selectedVoice) selectedVoice = britishVoices[0];
      } else {
        const englishVoices = voices.filter(v => v.lang.toLowerCase().startsWith('en'));
        if (englishVoices.length > 0) {
          const priorityKeywords = ['natural', 'google', 'microsoft', 'male', 'female'];
          for (const kw of priorityKeywords) {
            const found = englishVoices.find(v => v.name.toLowerCase().includes(kw));
            if (found) { selectedVoice = found; break; }
          }
          if (!selectedVoice) selectedVoice = englishVoices[0];
        }
      }
    }

    const isMale = selectedVoice && (
      selectedVoice.name.toLowerCase().includes('male') ||
      selectedVoice.name.includes('Daniel') ||
      selectedVoice.name.includes('Arthur') ||
      selectedVoice.name.includes('David') ||
      selectedVoice.name.includes('George') ||
      selectedVoice.name.includes('UK English')
    );

    activeSpeechState.current = {
      currentIndex: 0,
      chunks: filteredChunks,
      keepAliveId: setInterval(() => {
        if (window.speechSynthesis.speaking) {
          window.speechSynthesis.pause();
          window.speechSynthesis.resume();
        }
      }, 8000)
    };

    const speakNext = () => {
      const { currentIndex, chunks, keepAliveId } = activeSpeechState.current;
      if (currentIndex >= chunks.length) {
        if (keepAliveId) clearInterval(keepAliveId);
        activeSpeechState.current.keepAliveId = null;
        return;
      }

      const chunk = chunks[currentIndex];
      const u = new SpeechSynthesisUtterance(chunk);
      if (selectedVoice) u.voice = selectedVoice;
      
      // CONFIDENT & ENTHUSIASTIC TUNING V9.0
      u.pitch = isMale ? 0.98 : 1.02;
      u.rate = 1.08;
      u.volume = 1;

      u.onend = () => {
        activeSpeechState.current.currentIndex++;
        speakNext();
      };
      u.onerror = (e) => {
        const EXPECTED_ERRORS = ['interrupted', 'cancelled', 'cancel'];
        if (EXPECTED_ERRORS.includes(e.error)) {
          if (keepAliveId) clearInterval(keepAliveId);
          activeSpeechState.current.keepAliveId = null;
          return;
        }
        activeSpeechState.current.currentIndex++;
        speakNext();
      };

      (window as any)._miracleWebActiveUtterance = u;
      window.speechSynthesis.speak(u);
    };

    speakNext();
  }, []);

  // ── Auto-scroll ───────────────────────────────────────────────────────────────
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // ── Persistent drag listeners on document (handles BOTH panel and candle) ─────────
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      // Chat panel drag
      if (dragging.current && chatPanelRef.current) {
        const pw = chatPanelRef.current.offsetWidth;
        const ph = chatPanelRef.current.offsetHeight;
        const x = Math.max(0, Math.min(e.clientX - dragOffset.current.x, window.innerWidth - pw));
        const y = Math.max(0, Math.min(e.clientY - dragOffset.current.y, window.innerHeight - ph));
        setDragPos({ x, y });
      }
      // Candle drag
      if (candleDragging.current && candleRef.current) {
        const cw = candleRef.current.offsetWidth;
        const ch = candleRef.current.offsetHeight;
        const x = Math.max(0, Math.min(e.clientX - candleDragOffset.current.x, window.innerWidth - cw));
        const y = Math.max(0, Math.min(e.clientY - candleDragOffset.current.y, window.innerHeight - ch));
        setCandlePos({ x, y });
        candleHasMoved.current = true;
      }
    };
    const onUp = () => {
      dragging.current = false;
      candleDragging.current = false;
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
    };
  }, []);

  // ── Navigate to a website tab via event ───────────────────────────────────────
  const navigateTo = (tabId: string) => {
    window.dispatchEvent(new CustomEvent('miracle-navigate', { detail: tabId }));
    setIsOpen(false); // Close bot so user can see the tab change
  };

  // ── Check STT support + init recognition ───────────────────────────────────────
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      setSttSupported(true);
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setIsListening(false);
        sendMessage(transcript);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);
      recognitionRef.current = recognition;
    }
  }, []);

  const toggleSTT = () => {
    if (!recognitionRef.current) return;
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // ── Session Memory: restore returning visitor context ─────────────────────────────
  useEffect(() => {
    try {
      const saved = localStorage.getItem('miracle_visitor_session');
      if (saved) {
        const ctx = JSON.parse(saved);
        if (ctx.name) setCapturedName(ctx.name);
        if (ctx.enterprise) setCapturedEnterprise(ctx.enterprise);
        if (ctx.zones) setCapturedZones(ctx.zones);
        if (ctx.businessType) setCapturedBusinessType(ctx.businessType);
      }
    } catch { /* localStorage may be blocked */ }
  }, []);

  // Save session when tour is captured
  useEffect(() => {
    if (tourResult) {
      try {
        localStorage.setItem('miracle_visitor_session', JSON.stringify({
          name: tourResult.visitor_name,
          enterprise: capturedEnterprise,
          zones: capturedZones,
          businessType: capturedBusinessType,
          lastVisit: new Date().toISOString(),
        }));
      } catch { /* non-critical */ }
    }
  }, [tourResult]);

  // ── Focus input when opened + ROI keyword detection ────────────────────────────
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300);
      setOrbPulse(false);
    }
  }, [isOpen]);

  // Detect ROI/savings keywords in latest AI reply
  useEffect(() => {
    if (messages.length === 0) return;
    const last = messages[messages.length - 1];
    if (last.role !== 'assistant') return;
    const roiSignals = /\b(roi|return on investment|cost saving|how much.*(save|worth)|payback|efficiency gain|manual.*hour)/i;
    if (roiSignals.test(last.content) && !showROI) {
      setTimeout(() => setShowROI(true), 1200);
    }
  }, [messages]);

  // ── Greeting message on first open ───────────────────────────────────────
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          role: 'assistant',
          id: 'greeting',
          content: `👋 **Welcome to Miracle AI — The Sovereign Intelligence of Vigilant IT Solutions.**

I'm your dedicated Enterprise Architect. My objective is to eliminate legacy software chaos through our Single-Kernel OS.

Here is how I can assist you today:
- 🏨 **Miracle HMS & POS** — Map your operations to our deeply integrated hospitality and retail zones.
- 🛒 **Ecommerce, Delivery & Pharmacy** — Sync your online storefronts, logistics, and medical batch inventory directly with the core ledger.
- 👨‍⚕️ **Online Doctor Solution** — Seamlessly tie telemedicine and clinical appointments into unified billing.
- ⚡ **Task & Efficiency** — Discover how our AGI HR module auto-detects performance bonuses and calculates biometric payroll.
- 🔗 **BOM Inventory & Supply Chain** — Understand how selling an item instantly auto-deducts raw materials across all branches.
- 💰 **Analyze Pricing** — Compare Cloud SaaS vs. Local License for your exact enterprise scale.

**What type of enterprise are you running?** Tell me about your pain points, and I'll show you exactly how Miracle OS brings error-free automation to your core. 🚀

👉 Or tap **"⚡ Build My Plan"** below to start an interactive AI consultation. I will evaluate your unique needs and dynamically generate a custom Demo Plan for you!`,
        },
      ]);
    }
  }, [isOpen, messages.length]);

  // ── Send message to Gemini ────────────────────────────────────────────────
  const sendMessage = useCallback(async (text: string, displayContent?: string) => {
    if (!text.trim() || isLoading) return;

    // Interrupt active speech when user sends a new message
    try {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch {}
    if (activeSpeechState.current.keepAliveId) {
      clearInterval(activeSpeechState.current.keepAliveId);
      activeSpeechState.current.keepAliveId = null;
    }

    const userMsg: Message = { role: 'user', content: text, displayContent, id: Date.now().toString() };
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setInput('');
    setIsLoading(true);
    setShowSuggestions(false);

    try {
      const response = await fetch('/api/miracle-advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages.map(m => ({ role: m.role, content: m.content })) }),
      });

      const data = await response.json();
      const rawReply = data.reply || "⚠️ I couldn't get a response. Please try again or contact us on [WhatsApp](https://wa.me/8801711477509).";

      // ── Dynamic UI Sync parsing ───────────────────────────────────────────
      let cleanReply = rawReply;
      let matchedZones: string[] = [];
      let matchedIndustry: string | null = null;

      const syncZonesMatch = rawReply.match(/\[SYNC_ZONES:\s*([^\]]+)\]/i);
      if (syncZonesMatch) {
        matchedZones = syncZonesMatch[1].split(',').map((s: string) => s.trim().toUpperCase());
        cleanReply = cleanReply.replace(/\[SYNC_ZONES:\s*[^\]]+\]/gi, '');
      }

      const syncIndustryMatch = rawReply.match(/\[SYNC_INDUSTRY:\s*([^\]]+)\]/i);
      if (syncIndustryMatch) {
        matchedIndustry = syncIndustryMatch[1].trim();
        cleanReply = cleanReply.replace(/\[SYNC_INDUSTRY:\s*[^\]]+\]/gi, '');
      }

      // If AGI recommended zones or industry, sync GUI & navigate to price plan!
      if (matchedZones.length > 0 || matchedIndustry) {
        setTimeout(() => {
          // Navigate to price plan tab
          window.dispatchEvent(new CustomEvent('miracle-navigate', { detail: 'pricing' }));
          // Notify plan builder to check appropriate zones
          window.dispatchEvent(new CustomEvent('miracle-ai-sync-zones', {
            detail: { zones: matchedZones, industry: matchedIndustry }
          }));
        }, 1200);
      }

      const assistantMsg: Message = {
        role: 'assistant',
        content: cleanReply.trim(),
        id: (Date.now() + 1).toString(),
      };
      const newMessages = [...updatedMessages, assistantMsg];
      setMessages(newMessages);

      // ── TTS: Speak the reply (Confident & Enthusiastic British Voice, free of limit) ──
      speakResponse(cleanReply.trim());

      // ── Robust zone detection → show lead capture form ────────────────────
      const ZONE_SIGNALS = [
        /Z-\d{2}/i,                          
        /Z-[A-Z]+/i,                         
        /zone\s+(one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fourteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty)/i,
        /recommended\s+zone/i,
        /property\s+management/i,
        /point\s+of\s+sale/i,
        /human\s+resources/i,
        /command\s+grid/i,
        /inventory\s+matrix/i,
        /synapse\s+nexus/i,
        /sovereign\s+finance/i,
        /I recommend.*zone/i,
      ];
      const hasZones = ZONE_SIGNALS.some(r => r.test(rawReply));
      const msgCount = newMessages.filter(m => m.role === 'user').length;
      if (hasZones && msgCount >= 2 && !showLeadForm && !tourResult) {
        const zoneMatches: string[] = (rawReply.match(/Z-[A-Z0-9]+/gi) || []) as string[];
        const uniqueZones: string[] = Array.from(new Set(zoneMatches)).slice(0, 6);
        const allText = newMessages.map(m => m.content).join(' ').toLowerCase();
        const bType =
          allText.includes('hotel') || allText.includes('resort') ? 'Hotel & Hospitality' :
          allText.includes('restaurant') || allText.includes('food') ? 'Restaurant & F&B' :
          allText.includes('retail') || allText.includes('shop') ? 'Retail & Commerce' :
          allText.includes('real estate') || allText.includes('property') ? 'Real Estate & PMS' :
          allText.includes('manufacturing') ? 'Manufacturing' :
          allText.includes('corporate') || allText.includes('hr') ? 'Corporate Enterprise' :
          'Enterprise';
        setCapturedZones(uniqueZones);
        setCapturedBusinessType(bType);
        setTimeout(() => setShowLeadForm(true), 800);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: "⚠️ Connection issue. Please contact our team directly: [WhatsApp](https://wa.me/8801711477509)",
          id: (Date.now() + 2).toString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [messages, isLoading, showLeadForm, tourResult]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleSuggestion = (text: string, displayContent?: string) => {
    sendMessage(text, displayContent);
  };

  const handleClear = () => {
    setMessages([]);
    setShowSuggestions(true);
    setShowLeadForm(false);
    setTourResult(null);
    setShowAppointment(false);
    setCapturedZones([]);
  };

  return (
    <>
      {/* ── Keyframe styles injected globally ─────────────────────────────── */}
      <style>{`
        @keyframes miraiPulse {
          0%, 100% { opacity: 0.3; transform: scale(0.8); }
          50% { opacity: 1; transform: scale(1.2); }
        }
        @keyframes miraiOrbBreath {
          0%, 100% { box-shadow: 0 0 16px rgba(0,242,255,0.25), 0 0 40px rgba(0,242,255,0.1), inset 0 0 12px rgba(0,242,255,0.08); }
          50% { box-shadow: 0 0 28px rgba(0,242,255,0.55), 0 0 60px rgba(0,242,255,0.25), inset 0 0 20px rgba(0,242,255,0.15); }
        }
        @keyframes miraiOrbPingBig {
          0% { transform: scale(1); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }
        @keyframes miraiPanelSlide {
          from { opacity: 0; transform: translateY(20px) scale(0.97); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes miraiMsgSlide {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes clearGlow {
          0%, 100% { box-shadow: 0 0 5px rgba(0,242,255,0.4), inset 0 0 3px rgba(0,242,255,0.2); border-color: rgba(0,242,255,0.4); color: rgba(0,242,255,0.7); }
          50% { box-shadow: 0 0 12px rgba(152,0,75,0.8), inset 0 0 6px rgba(152,0,75,0.4); border-color: rgba(152,0,75,0.8); color: rgba(255,100,150,0.9); }
        }
        .clear-btn-glow {
          animation: clearGlow 2.5s infinite ease-in-out;
        }
        @keyframes candleFlicker {
          0%,100% { transform: scaleX(1) scaleY(1) translateY(0); opacity:1; }
          20% { transform: scaleX(0.92) scaleY(1.06) translateY(-1px) rotate(-1.5deg); opacity:0.97; }
          40% { transform: scaleX(1.06) scaleY(0.97) translateY(0px) rotate(1deg); opacity:1; }
          60% { transform: scaleX(0.95) scaleY(1.04) translateY(-2px) rotate(-0.5deg); opacity:0.96; }
          80% { transform: scaleX(1.03) scaleY(0.98) translateY(-1px) rotate(1.5deg); opacity:0.98; }
        }
        @keyframes candleInnerFlicker {
          0%,100% { transform: scaleX(1) scaleY(1); opacity:0.9; }
          33% { transform: scaleX(0.88) scaleY(1.08); opacity:0.75; }
          66% { transform: scaleX(1.1) scaleY(0.95); opacity:0.95; }
        }
        @keyframes candleGlow {
          0%,100% { box-shadow: 0 0 18px 6px rgba(0,200,255,0.35), 0 0 50px 10px rgba(0,180,255,0.15); }
          50% { box-shadow: 0 0 30px 10px rgba(0,230,255,0.55), 0 0 70px 18px rgba(0,200,255,0.25); }
        }
        @keyframes sparkle1 {
          0% { transform: translate(0,0) scale(1); opacity:0.9; }
          50% { transform: translate(-6px,-14px) scale(0.6); opacity:0.6; }
          100% { transform: translate(-3px,-28px) scale(0.1); opacity:0; }
        }
        @keyframes sparkle2 {
          0% { transform: translate(0,0) scale(1); opacity:0.8; }
          50% { transform: translate(7px,-12px) scale(0.5); opacity:0.5; }
          100% { transform: translate(4px,-24px) scale(0.1); opacity:0; }
        }
        @keyframes sparkle3 {
          0% { transform: translate(0,0) scale(0.8); opacity:0.7; }
          50% { transform: translate(-4px,-18px) scale(0.4); opacity:0.4; }
          100% { transform: translate(-8px,-30px) scale(0.05); opacity:0; }
        }
        @keyframes sparkle4 {
          0% { transform: translate(0,0) scale(0.9); opacity:0.85; }
          50% { transform: translate(5px,-16px) scale(0.45); opacity:0.45; }
          100% { transform: translate(9px,-26px) scale(0.05); opacity:0; }
        }
        @keyframes wickGlow {
          0%,100% { box-shadow: 0 0 4px 2px rgba(0,200,255,0.6); }
          50% { box-shadow: 0 0 8px 4px rgba(0,230,255,0.9); }
        }
        .mirai-panel-enter { animation: miraiPanelSlide 0.28s cubic-bezier(0.16,1,0.3,1) forwards; }
        .mirai-msg-enter { animation: miraiMsgSlide 0.22s ease forwards; }
        .mirai-orb-breath { animation: miraiOrbBreath 3s ease-in-out infinite; }
        .mirai-orb-ping { animation: miraiOrbPingBig 2s ease-out infinite; }
        .candle-flame { animation: candleFlicker 2.3s ease-in-out infinite; transform-origin: bottom center; }
        .candle-inner { animation: candleInnerFlicker 1.7s ease-in-out infinite; transform-origin: bottom center; }
        .candle-wrap { filter: drop-shadow(0 0 10px rgba(0,200,255,0.6)) drop-shadow(0 0 25px rgba(0,180,255,0.3)); animation: candleGlow 2.3s ease-in-out infinite; }
        @keyframes candleGlow {
          0%,100% { filter: drop-shadow(0 0 8px rgba(0,200,255,0.5)) drop-shadow(0 0 20px rgba(0,180,255,0.25)); }
          50% { filter: drop-shadow(0 0 16px rgba(0,230,255,0.8)) drop-shadow(0 0 35px rgba(0,200,255,0.4)); }
        }
        .spark1 { animation: sparkle1 1.8s ease-out infinite; }
        .spark2 { animation: sparkle2 2.1s ease-out 0.4s infinite; }
        .spark3 { animation: sparkle3 1.6s ease-out 0.8s infinite; }
        .spark4 { animation: sparkle4 2.4s ease-out 1.1s infinite; }
        .wick-glow { animation: wickGlow 1.4s ease-in-out infinite; }
        .mirai-drag-handle { cursor: grab; user-select: none; }
        .mirai-drag-handle:active { cursor: grabbing; }
      `}</style>


      {/* ── Floating Candle Trigger — DRAGGABLE ────────────────────────────── */}
      <div
        ref={candleRef}
        style={{
          position: 'fixed',
          bottom: candlePos ? undefined : '24px',
          right: candlePos ? undefined : '24px',
          top: candlePos ? candlePos.y : undefined,
          left: candlePos ? candlePos.x : undefined,
          zIndex: 9999,
          touchAction: 'none',
          cursor: 'grab',
        }}
        className="flex flex-col items-center gap-2"
        onPointerDown={(e) => {
          // Only drag on the wrapper div — buttons inside handle their own events
          if ((e.target as HTMLElement).tagName === 'BUTTON') return;
          if (!candleRef.current) return;
          const rect = candleRef.current.getBoundingClientRect();
          candleDragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
          candleDragging.current = true;
          candleHasMoved.current = false;
          e.preventDefault();
        }}
      >
        {/* Tooltip label */}
        {!isOpen && (
          <div
            className="bg-black/80 border border-cyan-400/30 text-cyan-300 text-[9px] font-mono tracking-widest px-2.5 py-1 rounded-lg whitespace-nowrap"
            style={{ backdropFilter: 'blur(12px)' }}
          >
            MIRACLE AI
          </div>
        )}

        {/* Attention ping ring */}
        {!isOpen && orbPulse && (
          <div
            className="mirai-orb-ping absolute"
            style={{
              width: 64, height: 64, borderRadius: '50%',
              border: '1.5px solid rgba(0,242,255,0.5)',
              bottom: 0, right: 0, pointerEvents: 'none',
            }}
          />
        )}

        {/* ── THE CANDLE BUTTON ─────────────────────────────────────── */}
        <button
          onClick={() => {
            if (candleHasMoved.current) { candleHasMoved.current = false; return; }
            setIsOpen((v) => !v);
          }}
          className="candle-wrap relative flex flex-col items-center justify-end cursor-pointer transition-transform hover:scale-105 active:scale-95"
          style={{
            width: 44,
            height: 80,
            background: 'none',
            border: 'none',
            outline: 'none',
            padding: 0,
            WebkitAppearance: 'none',
          }}
          aria-label="Open Miracle AI"
        >
          {/* Sparkles */}
          <span className="spark1 absolute" style={{ width:4,height:4,borderRadius:'50%',background:'#00f2ff',top:2,left:'50%',marginLeft:-2,boxShadow:'0 0 6px #00f2ff' }} />
          <span className="spark2 absolute" style={{ width:3,height:3,borderRadius:'50%',background:'#7af8ff',top:4,left:'55%',boxShadow:'0 0 5px #7af8ff' }} />
          <span className="spark3 absolute" style={{ width:3,height:3,borderRadius:'50%',background:'#ffffff',top:3,left:'40%',boxShadow:'0 0 4px #fff' }} />
          <span className="spark4 absolute" style={{ width:2,height:2,borderRadius:'50%',background:'#00e5ff',top:6,left:'60%',boxShadow:'0 0 5px #00e5ff' }} />

          {/* Outer flame */}
          <span className="candle-flame absolute" style={{
            bottom: 38, left: '50%', marginLeft: -11,
            width: 22, height: 30,
            borderRadius: '50% 50% 30% 30% / 60% 60% 40% 40%',
            background: 'linear-gradient(180deg, #fff 0%, #00f2ff 30%, #0077ff 70%, rgba(0,80,255,0.3) 100%)',
            boxShadow: '0 0 12px 4px rgba(0,200,255,0.7), 0 0 30px 8px rgba(0,180,255,0.3)',
            filter: 'blur(0.5px)',
          }} />

          {/* Inner flame core */}
          <span className="candle-inner absolute" style={{
            bottom: 40, left: '50%', marginLeft: -5,
            width: 10, height: 16,
            borderRadius: '50% 50% 30% 30% / 60% 60% 40% 40%',
            background: 'linear-gradient(180deg, #ffffff 0%, #aaf5ff 50%, rgba(0,200,255,0.4) 100%)',
            filter: 'blur(0.3px)',
          }} />

          {/* Wick */}
          <span className="wick-glow absolute" style={{
            bottom: 38, left: '50%', marginLeft: -1,
            width: 2, height: 8, borderRadius: 2,
            background: 'linear-gradient(180deg,#aaa 0%,#333 100%)',
          }} />

          {/* Wax body */}
          <span style={{
            position:'absolute', bottom:0, left:'50%', marginLeft:-13,
            width:26, height:40,
            borderRadius: '4px 4px 8px 8px',
            background: 'linear-gradient(180deg, rgba(0,220,255,0.12) 0%, rgba(0,100,200,0.22) 50%, rgba(0,30,80,0.45) 100%)',
            border: '1px solid rgba(0,200,255,0.3)',
          }} />

          {/* Wax drip */}
          <span style={{
            position:'absolute', bottom:26, left:'50%', marginLeft:-13,
            width:5, height:7,
            borderRadius:'0 0 4px 4px',
            background:'rgba(0,200,255,0.2)',
          }} />

          {/* Unread dot */}
          {!isOpen && messages.length === 0 && (
            <span className="absolute" style={{ top:-2, right:-2, width:9, height:9, borderRadius:'50%', background:'#00f2ff', boxShadow:'0 0 8px #00f2ff' }} />
          )}
        </button>
      </div>

      {/* ── Chat Panel ────────────────────────────────────────────────────── */}
      {isOpen && (
        <div
          ref={chatPanelRef}
          className="mirai-panel-enter"
          style={{
            position: 'fixed',
            bottom: dragPos ? undefined : candlePos ? undefined : '90px',
            right: dragPos ? undefined : candlePos ? undefined : '20px',
            top: dragPos ? dragPos.y : candlePos ? Math.max(0, candlePos.y - 770) : undefined,
            left: dragPos ? dragPos.x : candlePos ? Math.max(0, Math.min(candlePos.x - 680, window.innerWidth - 710)) : undefined,
            width: 'min(700px, calc(100vw - 24px))',
            height: 'min(750px, calc(100vh - 110px))',
            zIndex: 9998,
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 20,
            overflow: 'hidden',
            background: 'rgba(4,4,14,0.97)',
            border: '1px solid rgba(0,242,255,0.18)',
            boxShadow: '0 8px 60px rgba(0,0,0,0.8), 0 0 40px rgba(0,242,255,0.08)',
            backdropFilter: 'blur(24px)',
          }}
        >
          {/* ── Header — DRAG HANDLE ─────────────────────────────────────── */}
          <div
            className="mirai-drag-handle flex items-center gap-3 px-4 py-3 shrink-0"
            style={{
              background: 'linear-gradient(90deg, rgba(0,242,255,0.06) 0%, rgba(157,0,255,0.04) 100%)',
              borderBottom: '1px solid rgba(0,242,255,0.12)',
            }}
            onPointerDown={(e) => {
              if ((e.target as HTMLElement).closest('button')) return;
              const panel = chatPanelRef.current;
              if (!panel) return;
              const rect = panel.getBoundingClientRect();
              dragOffset.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
              dragging.current = true;
              e.preventDefault();
            }}
          >
            <div className="relative shrink-0">
              <MiracleFlame size={22} animate={true} />
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-cyan-400"
                style={{ boxShadow: '0 0 6px #00f2ff', border: '1px solid #04040e' }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-[12px] font-bold font-mono tracking-wider">MIRACLE AI</p>
              <p className="text-cyan-400/60 text-[9px] font-mono tracking-widest">ENTERPRISE INTELLIGENCE · ONLINE</p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 1 && (
                <button
                  onClick={handleClear}
                  className="clear-btn-glow text-[9px] font-mono px-2 py-1 rounded border transition-colors"
                  title="Clear chat"
                >
                  CLEAR
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-600 hover:text-white transition-colors p-1 rounded"
                aria-label="Close Miracle AI"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 1L13 13M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>

          {/* SPEAK MIRACLE ON/OFF TOGGLE BAR */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '8px 16px',
            background: 'rgba(0,0,0,0.3)',
            borderBottom: '1px solid rgba(0,242,255,0.08)',
            fontSize: '10px',
            fontFamily: "'Inter', sans-serif",
            letterSpacing: '1.5px',
            fontWeight: 800,
            userSelect: 'none',
            flexShrink: 0,
          }}>
            <span style={{ color: 'rgba(255,255,255,0.5)' }}>SPEAK MIRACLE ON/OFF:</span>
            <button
              onClick={() => setIsMuted(prev => !prev)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: `1px solid ${isMuted ? 'rgba(255,49,49,0.3)' : 'rgba(57,255,20,0.3)'}`,
                borderRadius: '14px',
                padding: '4px 10px',
                color: isMuted ? '#FF3131' : '#39FF14',
                fontSize: '9px',
                fontWeight: 900,
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: isMuted ? 'none' : '0 0 10px rgba(57,255,20,0.2)',
              }}
            >
              <span style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: isMuted ? '#FF3131' : '#39FF14',
                boxShadow: isMuted ? '0 0 8px #FF3131' : '0 0 8px #39FF14',
                display: 'inline-block',
              }} />
              {isMuted ? 'OFF' : 'ON'}
            </button>
          </div>

          {/* ── Messages ────────────────────────────────────────────────── */}
          <div
            className="flex-1 overflow-y-auto px-3 py-3 space-y-3"
            style={{ scrollbarWidth: 'thin', scrollbarColor: 'rgba(0,242,255,0.15) transparent' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`mirai-msg-enter flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="shrink-0 mr-2 mt-1">
                    <MiracleFlame size={16} animate={false} />
                  </div>
                )}
                <div
                  className="max-w-[88%] rounded-2xl px-4 py-3"
                  style={
                    msg.role === 'user'
                      ? {
                          background: 'rgba(0,242,255,0.1)',
                          border: '1px solid rgba(0,242,255,0.25)',
                          borderBottomRightRadius: 4,
                        }
                      : {
                          background: 'rgba(255,255,255,0.04)',
                          border: '1px solid rgba(255,255,255,0.06)',
                          borderBottomLeftRadius: 4,
                        }
                  }
                >
                  {msg.role === 'user' ? (
                    <p className="text-[12px] text-white leading-relaxed">{msg.displayContent || msg.content}</p>
                  ) : (
                    <MiracleMarkdown content={msg.content} onNavigate={navigateTo} />
                  )}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="mirai-msg-enter flex justify-start">
                <div className="shrink-0 mr-2 mt-1">
                  <MiracleFlame size={16} animate={false} />
                </div>
                <div
                  className="rounded-2xl"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    borderBottomLeftRadius: 4,
                  }}
                >
                  <TypingIndicator />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />

            {showLeadForm && !tourResult && (
              <div className="px-3 pb-2 mirai-msg-enter">
                <LeadCaptureForm
                  zones={capturedZones}
                  businessType={capturedBusinessType}
                  conversationSummary={messages.slice(-4).map(m => `${m.role}: ${m.content.slice(0, 120)}`).join(' | ')}
                  onCaptured={(result) => {
                    setTourResult(result);
                    setShowLeadForm(false);
                    setLeadId(result.lead_id);
                  }}
                />
              </div>
            )}

            {tourResult && !showAppointment && (
              <div className="px-3 pb-2 mirai-msg-enter">
                <TourReadyPanel
                  result={tourResult}
                  zones={capturedZones}
                  onBookAppointment={() => setShowAppointment(true)}
                />
              </div>
            )}

            {/* ── Appointment Picker ───────────────────────────────────────── */}
            {showAppointment && tourResult && (
              <div className="px-3 pb-2 mirai-msg-enter">
                <AppointmentPicker
                  leadId={leadId}
                  phone={capturedPhone}
                  visitorName={tourResult.visitor_name}
                  enterpriseName={capturedEnterprise}
                  zones={capturedZones}
                  onBooked={(slotLabel) => {
                    setShowAppointment(false);
                    setMessages(prev => [...prev, {
                      role: 'assistant',
                      id: Date.now().toString(),
                      content: `✅ **Appointment confirmed!** Our engineer will contact you **${slotLabel}** on your WhatsApp.\n\n📞 You can also reach them directly: [WhatsApp +8801711477509](https://wa.me/8801711477509)\n\nIs there anything else I can help you with?`,
                    }]);
                  }}
                />
              </div>
            )}
          </div>

          {/* ── Quick Action Buttons (navigate website tabs) ──────────────── */}
          {showSuggestions && messages.length <= 1 && !isLoading && (
            <div className="px-3 pb-1 shrink-0 flex gap-2 flex-wrap">
              <button
                onClick={() => handleSuggestion('__INITIATE_PLAN_BUILDER__', 'I want to build my custom plan')}
                className="flex items-center gap-1.5 text-[10px] font-bold font-mono px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'rgba(99,102,241,0.15)', border: '1px solid rgba(99,102,241,0.35)', color: '#818cf8' }}
              >
                ⚡ Build My Plan
              </button>
              <button
                onClick={() => navigateTo('solutions')}
                className="flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'rgba(0,242,255,0.06)', border: '1px solid rgba(0,242,255,0.2)', color: '#00f2ff' }}
              >
                🗂️ See All Zones
              </button>
              <button
                onClick={() => navigateTo('demo')}
                className="flex items-center gap-1.5 text-[10px] font-mono px-3 py-1.5 rounded-lg transition-all"
                style={{ background: 'rgba(16,185,129,0.06)', border: '1px solid rgba(16,185,129,0.2)', color: '#34d399' }}
              >
                🎮 Live Demo
              </button>
            </div>
          )}

          {/* ── Suggested Prompts ───────────────────────────────────────── */}
          {showSuggestions && messages.length <= 1 && !isLoading && (
            <div className="px-3 pb-2 shrink-0">
              <p className="text-[9px] text-gray-600 font-mono tracking-widest mb-2">ASK MIRACLE AI</p>
              <div className="flex flex-wrap gap-1.5">
                {SUGGESTED_PROMPTS.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => handleSuggestion(s.text)}
                    className="text-[10px] text-cyan-300/80 border border-cyan-400/15 hover:border-cyan-400/40 hover:text-cyan-200 bg-cyan-500/5 hover:bg-cyan-500/10 px-2.5 py-1 rounded-lg transition-all duration-200 font-mono"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── Input Bar ───────────────────────────────────────────────── */}
          <div
            className="shrink-0 p-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
          >
            <form onSubmit={handleSubmit} className="flex gap-2 items-center">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading}
                placeholder={isListening ? '🎤 Listening...' : 'Ask about zones, pricing, integrations...'}
                className="flex-1 bg-white/5 border border-white/10 focus:border-cyan-400/40 rounded-xl px-4 py-2.5 text-[12px] text-white placeholder-gray-600 outline-none font-sans transition-colors"
                style={isListening ? { borderColor: 'rgba(239,68,68,0.4)', background: 'rgba(239,68,68,0.05)' } : {}}
              />
              {/* STT Mic Button */}
              {sttSupported && (
                <button
                  type="button"
                  onClick={toggleSTT}
                  disabled={isLoading}
                  className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-30"
                  style={{
                    background: isListening ? 'rgba(239,68,68,0.2)' : 'rgba(255,255,255,0.05)',
                    border: isListening ? '1px solid rgba(239,68,68,0.5)' : '1px solid rgba(255,255,255,0.08)',
                  }}
                  aria-label={isListening ? 'Stop listening' : 'Voice input'}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                    <rect x="9" y="2" width="6" height="12" rx="3"
                      fill={isListening ? '#ef4444' : 'rgba(255,255,255,0.4)'} />
                    <path d="M5 10c0 3.866 3.134 7 7 7s7-3.134 7-7"
                      stroke={isListening ? '#ef4444' : 'rgba(255,255,255,0.4)'} strokeWidth="2"
                      strokeLinecap="round" fill="none"/>
                    <line x1="12" y1="17" x2="12" y2="22"
                      stroke={isListening ? '#ef4444' : 'rgba(255,255,255,0.4)'} strokeWidth="2"
                      strokeLinecap="round"/>
                  </svg>
                </button>
              )}
              {/* Send Button */}
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="shrink-0 w-9 h-9 flex items-center justify-center rounded-xl transition-all duration-200 disabled:opacity-30"
                style={{
                  background: input.trim() && !isLoading
                    ? 'linear-gradient(135deg, rgba(0,242,255,0.8), rgba(0,180,220,0.9))'
                    : 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(0,242,255,0.2)',
                }}
                aria-label="Send"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M13 7L7 1M13 7L7 13" stroke={input.trim() && !isLoading ? '#04040e' : '#4b5563'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </form>
            {/* Footer branding */}
            <p className="text-[8px] text-gray-700 font-mono text-center mt-2 tracking-widest">
              MIRACLE AI · VIGILANT IT SOLUTIONS · ZERO HALLUCINATION PROTOCOL
            </p>
          </div>
        </div>
      )}
    </>
  );
}
