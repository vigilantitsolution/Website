'use client';
import React, { useState, useEffect } from 'react';
import { CheckCircle2, X, Calculator, ExternalLink } from 'lucide-react';
import { ZONES_DATA, ZoneDefinition } from '../../lib/zonesData';
import { HMS_ZONES_DATA, HmsZoneDefinition } from '../../lib/hmsZonesData';
import { POS_ZONES_DATA, PosZoneDefinition } from '../../lib/posZonesData';
import { FuturisticImage } from '../../lib/templateEngine';

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const resolveDirectImageUrl = (url: string) => {
  if (!url) return '';
  const driveRegex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/;
  const driveMatch = url.match(driveRegex);
  if (driveMatch) return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
  return url;
};

// ─── PRODUCT IDENTITY ─────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 'os',
    name: 'Miracle OS',
    tagline: 'Hospitality Enterprise Resource Platform',
    sub: '31 Sovereign Zones · Hotel · Resort · Cruise · F&B',
    icon: '🏨',
    color: '#D4AF37',
    glow: 'rgba(212,175,55,0.35)',
    border: 'rgba(212,175,55,0.5)',
    badge: 'HOSPITALITY ERP',
    demoUrl: 'https://miracle.vigilantitsolution.com',
    demoLabel: 'LAUNCH LIVE OS',
  },
  {
    id: 'hms',
    name: 'Miracle HMS',
    tagline: 'Healthcare Enterprise Resource Platform',
    sub: '17 Clinical Zones · Hospital · Clinic · Diagnostic Centre',
    icon: '🏥',
    color: '#00FF88',
    glow: 'rgba(0,255,136,0.3)',
    border: 'rgba(0,255,136,0.5)',
    badge: 'HEALTHCARE ERP',
    demoUrl: 'https://hms.vigilantitsolution.com',
    demoLabel: 'LAUNCH LIVE HMS',
  },
  {
    id: 'pos',
    name: 'Miracle POS',
    tagline: 'Multi-Terminal Hospitality Commerce Engine',
    sub: '8 Dept Terminals · Guest App · Delivery · Inventory',
    icon: '🛒',
    color: '#00D4FF',
    glow: 'rgba(0,212,255,0.3)',
    border: 'rgba(0,212,255,0.5)',
    badge: 'COMMERCE ENGINE',
    demoUrl: 'https://pos-app.vigilantitsolution.com/auth',
    demoLabel: 'LAUNCH LIVE POS',
  },
];

// ─── OS CATEGORY FALLBACK IMAGES ───────────────────────────────────────────────
const getOsZoneImage = (zone: ZoneDefinition) => {
  if (zone.imageUrl && zone.imageUrl.trim() !== '') return resolveDirectImageUrl(zone.imageUrl);
  switch (zone.category) {
    case 'hospitality': return 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop';
    case 'pos':         return 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=600&auto=format&fit=crop';
    case 'erp':         return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop';
    case 'ops':         return 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?q=80&w=600&auto=format&fit=crop';
    default:            return 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=600&auto=format&fit=crop';
  }
};

const getHmsZoneImage = (zone: HmsZoneDefinition) => {
  if (zone.imageUrl && zone.imageUrl.trim() !== '') return resolveDirectImageUrl(zone.imageUrl);
  switch (zone.category) {
    case 'clinical':      return 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=600&auto=format&fit=crop';
    case 'emergency':     return 'https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?q=80&w=600&auto=format&fit=crop';
    case 'pharmacy':      return 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=600&auto=format&fit=crop';
    case 'finance':       return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop';
    case 'hr':            return 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=600&auto=format&fit=crop';
    case 'intelligence':  return 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=600&auto=format&fit=crop';
    case 'portals':       return 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop';
    default:              return 'https://images.unsplash.com/photo-1551601651-2a8555f1a136?q=80&w=600&auto=format&fit=crop';
  }
};

const getPosZoneImage = (zone: PosZoneDefinition) => {
  if (zone.imageUrl && zone.imageUrl.trim() !== '') return resolveDirectImageUrl(zone.imageUrl);
  switch (zone.category) {
    case 'terminals':   return 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop';
    case 'guest':       return 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop';
    case 'delivery':    return 'https://images.unsplash.com/photo-1526367790999-0150786686a2?q=80&w=600&auto=format&fit=crop';
    case 'management':  return 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop';
    case 'integration': return 'https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=600&auto=format&fit=crop';
    default:            return 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=600&auto=format&fit=crop';
  }
};

// ─── ZONE DETAIL DRAWER ───────────────────────────────────────────────────────

function ZoneDetailDrawer({
  zone, onClose, accentColor, getImage,
}: {
  zone: any; onClose: () => void; accentColor: string; getImage: (z: any) => string;
}) {
  const [estimateCloud, setEstimateCloud] = useState(true);
  const [estimateLocal, setEstimateLocal] = useState(false);
  const [estimateTerminalQty, setEstimateTerminalQty] = useState(0);
  const [estimateScannerQty, setEstimateScannerQty]   = useState(0);
  const [estimateTabletQty, setEstimateTabletQty]     = useState(0);

  const cloudPrice  = zone.cloudPrice  ?? 0;
  const localPrice  = zone.localPrice  ?? 0;
  const hasPrice    = cloudPrice > 0 || localPrice > 0;

  const estimate =
    (estimateCloud ? cloudPrice : 0) +
    (estimateLocal ? localPrice : 0) +
    estimateTerminalQty * 450 +
    estimateScannerQty  * 300 +
    estimateTabletQty   * 150;

  const rgb = accentColor === '#00FF88' ? '0,255,136' :
              accentColor === '#00D4FF' ? '0,212,255' : '212,175,55';

  let items: string[] = zone.carouselMedia && zone.carouselMedia.length > 0
    ? zone.carouselMedia
    : [getImage(zone),
       'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
       'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1000&auto=format&fit=crop'];
  if (items.length < 6) items = [...items, ...items, ...items];

  return (
    <div className="fixed inset-0 bg-black/85 flex items-center justify-center z-50 p-4 animate-in fade-in duration-200">
      <div
        className="rounded-2xl w-full max-w-5xl border max-h-[90vh] h-[80vh] overflow-hidden relative flex flex-col @md:flex-row shadow-2xl animate-in zoom-in-95 duration-300"
        style={{ borderColor: `rgba(${rgb},0.4)`, boxShadow: `0 0 60px rgba(${rgb},0.15)`, background: '#06060f' }}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-50 text-white/50 hover:text-white bg-black/50 hover:bg-black/80 p-2 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT: Details */}
        <div className="w-full @md:w-1/2 p-6 @md:p-8 flex flex-col h-full bg-black/40 overflow-y-auto space-y-5 custom-scrollbar">
          {/* Zone ID + Name */}
          <div className="flex items-center gap-3 text-left">
            <span className="text-xs font-orbitron font-bold px-3 py-1 rounded border"
              style={{ background: `rgba(${rgb},0.1)`, color: accentColor, borderColor: `rgba(${rgb},0.3)` }}>
              {zone.code}
            </span>
            <h3 className="text-xl font-bold font-orbitron text-white uppercase tracking-wide leading-tight">
              {zone.name}
            </h3>
          </div>

          {/* Pitch */}
          <div className="text-left">
            <h4 className="text-[10px] font-orbitron font-bold uppercase tracking-widest mb-2" style={{ color: accentColor }}>
              Executive Overview
            </h4>
            <p className="text-xs text-gray-300 leading-relaxed bg-black/40 border border-white/5 p-4 rounded-xl">
              {zone.pitch}
            </p>
          </div>

          {/* Cost Estimator */}
          {hasPrice && (
            <div className="bg-slate-900/60 border rounded-2xl p-5 space-y-4" style={{ borderColor: `rgba(${rgb},0.2)` }}>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <div className="flex items-center gap-2">
                  <Calculator className="w-4 h-4" style={{ color: accentColor }} />
                  <span className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">Zone Cost Estimator</span>
                </div>
                <span className="text-[9px] font-mono rounded border px-2 py-0.5" style={{ color: accentColor, borderColor: `rgba(${rgb},0.3)`, background: `rgba(${rgb},0.08)` }}>INTERACTIVE</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setEstimateCloud(!estimateCloud)}
                  className={`p-3 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 cursor-pointer text-left ${estimateCloud ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
                  style={estimateCloud ? { background: `rgba(${rgb},0.08)`, borderColor: `rgba(${rgb},0.35)` } : { background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[9px] font-orbitron font-bold text-gray-400">CLOUD LICENSE</span>
                    <div className="w-2 h-2 rounded-full" style={{ background: estimateCloud ? accentColor : '#4b5563' }} />
                  </div>
                  <span className="text-sm font-mono font-bold text-white">${cloudPrice}<span className="text-[9px] text-gray-400 font-sans">/mo</span></span>
                </button>

                <button onClick={() => setEstimateLocal(!estimateLocal)}
                  className={`p-3 rounded-xl border flex flex-col items-start gap-1 transition-all duration-300 cursor-pointer text-left ${estimateLocal ? 'opacity-100' : 'opacity-50 hover:opacity-100'}`}
                  style={estimateLocal ? { background: `rgba(${rgb},0.08)`, borderColor: `rgba(${rgb},0.35)` } : { background: 'rgba(0,0,0,0.4)', borderColor: 'rgba(255,255,255,0.05)' }}>
                  <div className="flex justify-between items-center w-full">
                    <span className="text-[9px] font-orbitron font-bold text-gray-400">LOCAL HOSTING</span>
                    <div className="w-2 h-2 rounded-full" style={{ background: estimateLocal ? accentColor : '#4b5563' }} />
                  </div>
                  <span className="text-sm font-mono font-bold text-white">${localPrice.toLocaleString()}<span className="text-[9px] text-gray-400 font-sans"> one-off</span></span>
                </button>
              </div>

              {/* Hardware */}
              <div className="space-y-2">
                <span className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-widest block">Hardware Add-ons</span>
                <div className="grid grid-cols-1 @sm:grid-cols-3 gap-2">
                  {[
                    { label: 'POS Terminal', price: 450, qty: estimateTerminalQty, set: (v: number) => setEstimateTerminalQty(v) },
                    { label: 'Scanner',      price: 300, qty: estimateScannerQty,  set: (v: number) => setEstimateScannerQty(v) },
                    { label: 'Tablet',       price: 150, qty: estimateTabletQty,   set: (v: number) => setEstimateTabletQty(v) },
                  ].map((hw) => (
                    <div key={hw.label} className="bg-black/40 border border-white/5 p-2 rounded-xl flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[9px] font-bold text-white uppercase">{hw.label}</span>
                        <span className="text-[8px] font-mono text-gray-500">${hw.price} ea</span>
                      </div>
                      <div className="flex items-center gap-1 border border-white/10 rounded-lg p-0.5 bg-black/60">
                        <button onClick={() => hw.set(Math.max(0, hw.qty - 1))} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white">-</button>
                        <span className="w-5 text-center text-xs font-mono font-bold text-white">{hw.qty}</span>
                        <button onClick={() => hw.set(hw.qty + 1)} className="w-5 h-5 flex items-center justify-center text-xs font-bold text-gray-400 hover:text-white">+</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-black/60 border rounded-xl p-4 flex justify-between items-center" style={{ borderColor: `rgba(${rgb},0.2)` }}>
                <div className="flex flex-col text-left">
                  <span className="text-[9px] font-orbitron font-bold text-gray-400 uppercase">Estimated Zone Total</span>
                  <span className="text-[8px] text-gray-500">For this zone only</span>
                </div>
                <span className="text-lg font-mono font-bold" style={{ color: accentColor, textShadow: `0 0 16px rgba(${rgb},0.5)` }}>
                  ${estimate.toLocaleString()}
                </span>
              </div>
            </div>
          )}

          {/* Features */}
          <div className="text-left">
            <h4 className="text-[10px] font-orbitron font-bold text-pink-500 uppercase tracking-widest mb-3">Enterprise Capabilities</h4>
            <div className="grid grid-cols-1 @md:grid-cols-2 gap-2">
              {zone.features.map((feat: string, i: number) => (
                <div key={i} className="flex gap-2.5 items-center text-xs text-gray-300 bg-black/20 px-3.5 py-2.5 rounded-xl border border-white/5">
                  <CheckCircle2 className="w-4 h-4 text-pink-500 shrink-0 rounded-full" />
                  <span className="text-left">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Data Flow */}
          <div className="text-left border-t border-white/5 pt-4">
            <h4 className="text-[10px] font-orbitron font-bold text-amber-500 uppercase tracking-widest mb-2">Operational Data Flow</h4>
            <div className="bg-black/40 p-3.5 rounded-xl border border-white/5 font-mono text-[9px] leading-relaxed text-gray-400">
              {zone.dataFlow}
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-between items-center text-[9px] text-gray-500 font-mono">
            <span>CLEARANCE: {zone.access}</span>
          </div>
        </div>

        {/* RIGHT: Image carousel */}
        <div className="w-full @md:w-1/2 bg-black relative h-[260px] @md:h-full overflow-hidden hidden @md:block group">
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-transparent to-black/20 pointer-events-none" />
          <div className="relative w-full h-full">
            <div className="absolute w-full animate-[marquee-vertical_35s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col pt-4">
              {items.map((url: string, i: number) => {
                const driveRegex = /(?:drive\.google\.com\/(?:file\/d\/|open\?id=)|docs\.google\.com\/file\/d\/)([a-zA-Z0-9_-]+)/;
                const driveMatch = url.match(driveRegex);
                if (driveMatch) {
                  return (
                    <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                      <FuturisticImage src={`https://lh3.googleusercontent.com/d/${driveMatch[1]}`} className="w-full h-full border border-white/10 rounded-2xl opacity-70 hover:opacity-100 transition-opacity object-cover" alt="Showcase" />
                    </div>
                  );
                }
                const ytMatch = url.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/);
                if (ytMatch && ytMatch[2].length === 11) {
                  return (
                    <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                      <iframe src={`https://www.youtube.com/embed/${ytMatch[2]}?autoplay=1&mute=1&loop=1&playlist=${ytMatch[2]}&controls=0`} className="w-full h-full border border-white/10 rounded-2xl opacity-70 hover:opacity-100 transition-opacity" allow="autoplay; encrypted-media" title="Showcase" />
                    </div>
                  );
                }
                const isVideo = /\.(mp4|webm|ogg)/i.test(url);
                if (isVideo) {
                  return (
                    <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                      <video src={url} muted autoPlay loop playsInline className="w-full h-full object-cover rounded-2xl border border-white/10 opacity-70 hover:opacity-100 transition-opacity" />
                    </div>
                  );
                }
                return (
                  <div key={i} className="w-full h-[300px] @md:h-[400px] p-4 shrink-0">
                    <FuturisticImage src={resolveDirectImageUrl(url)} alt="Zone" className="w-full h-full object-cover rounded-2xl border border-white/10 shadow-2xl opacity-70 hover:opacity-100 transition-opacity" onError={(e: any) => { (e.target as any).src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop'; }} />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── ZONE CARD ─────────────────────────────────────────────────────────────────

function ZoneCard({ zone, accentColor, onClick, getImage, isLight = false }: {
  zone: any; accentColor: string; onClick: () => void; getImage: (z: any) => string; isLight?: boolean;
}) {
  const rgb = accentColor === '#00FF88' ? '0,255,136' :
              accentColor === '#00D4FF' ? '0,212,255' : '212,175,55';
  const zoneImage = getImage(zone);

  // Exact gradient colors for theme compatibility without CSS regex interference
  const imageGradient = isLight 
    ? "linear-gradient(to bottom, rgba(255, 255, 255, 0) 70%, rgba(255, 255, 255, 0.98) 100%)"
    : "linear-gradient(to bottom, rgba(2, 6, 17, 0.05) 0%, rgba(2, 6, 17, 0.45) 60%, rgba(2, 6, 17, 0.92) 100%)";

  const imageOverlayColor = isLight ? "rgba(255, 255, 255, 0.02)" : "rgba(0, 0, 0, 0.25)";

  return (
    <div
      onClick={onClick}
      className={`group relative h-80 @sm:h-96 rounded-2xl border cursor-pointer overflow-hidden transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between
        ${isLight 
          ? "bg-white border-slate-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.03)]" 
          : "bg-[#020617]/40 border-white/5 backdrop-blur-md"
        }`}
      style={{ ['--hover-glow' as any]: `rgba(${rgb},0.25)` }}
      onMouseEnter={e => { 
        (e.currentTarget as HTMLElement).style.borderColor = `rgba(${rgb},0.4)`; 
        (e.currentTarget as HTMLElement).style.boxShadow = isLight ? `0 12px 24px rgba(${rgb},0.12)` : `0 0 20px rgba(${rgb},0.2)`; 
      }}
      onMouseLeave={e => { 
        (e.currentTarget as HTMLElement).style.borderColor = isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(255,255,255,0.05)'; 
        (e.currentTarget as HTMLElement).style.boxShadow = 'none'; 
      }}
    >
      {/* Image */}
      <div className="absolute inset-x-0 top-0 h-40 @sm:h-48 overflow-hidden shrink-0">
        <div 
          className="absolute inset-0 z-10 pointer-events-none" 
          style={{ background: imageGradient }}
        />
        <div 
          className="absolute inset-0 transition-all duration-500 z-10 group-hover:opacity-0 pointer-events-none" 
          style={{ background: imageOverlayColor }}
        />
        <FuturisticImage
          src={resolveDirectImageUrl(zoneImage)}
          alt={zone.name}
          className={`w-full h-full object-cover group-hover:scale-102 transition-all duration-700 ease-out ${isLight ? "opacity-95" : "opacity-85"} group-hover:opacity-100`}
          onError={(e: any) => { (e.target as any).src = 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop'; }}
        />
        <div className="absolute top-4 inset-x-4 z-20 flex justify-between items-center">
          <span className="text-[10px] font-orbitron font-extrabold px-2.5 py-0.5 rounded-md tracking-wider shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
            style={{ background: `rgba(${rgb},0.12)`, color: accentColor, border: `1px solid rgba(${rgb},0.3)` }}>
            {zone.code}
          </span>
          <span className={`text-[9px] font-orbitron font-bold backdrop-blur-md px-2.5 py-0.5 rounded-md uppercase tracking-widest border
            ${isLight 
              ? "bg-slate-100/90 text-slate-700 border-slate-200/80" 
              : "text-white/60 bg-black/40 border-white/10"
            }`}>
            {zone.category}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="px-5 pb-5 pt-2 flex flex-col flex-1 justify-between z-20 relative text-left">
        <div className="space-y-2 mt-40 @sm:mt-48">
          <h3 className="text-sm font-bold font-orbitron uppercase tracking-wide leading-snug transition-colors"
            style={{ color: isLight ? '#0f172a' : 'white', ['--hover-color' as any]: accentColor }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = accentColor; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = isLight ? '#0f172a' : 'white'; }}>
            {(zone as any).seoHeadline || zone.name}
          </h3>
          <p className="text-[11px] leading-relaxed line-clamp-3 transition-colors font-medium"
            style={{ color: isLight ? '#334155' : 'rgba(255,255,255,0.7)' }}>
            {(zone as any).seoDescription || zone.pitch}
          </p>
        </div>

        <div className={`pt-3 border-t flex items-center justify-between text-[9px] font-mono ${isLight ? "border-slate-200" : "border-white/5"}`}
          style={{ color: isLight ? '#475569' : '#9ca3af' }}>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: accentColor }} />
            {zone.access?.split(',')[0]}
          </span>
          <span className="font-orbitron font-bold uppercase transition-all" style={{ color: accentColor }}>EXPLORE →</span>
        </div>
      </div>

      {/* Bottom glow bar */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: accentColor }} />
    </div>
  );
}

// ─── MAIN COMPONENT ────────────────────────────────────────────────────────────

export default function SolutionsTab(p: any) {
  const { solutionsCategory, setSolutionsCategory, selectedZoneDetail, setSelectedZoneDetail, layout } = p;
  const isLight = layout?.theme === 'light' || 
                  layout?.cssClasses?.includes('bg-slate-50') || 
                  layout?.cssClasses?.includes('bg-white') ||
                  layout?.cssClasses?.includes('bg-slate-100') ||
                  layout?.cssClasses?.includes('bg-gray-50') ||
                  layout?.cssClasses?.includes('bg-gray-100');

  const [activeProduct, setActiveProduct] = useState<'os' | 'hms' | 'pos'>('os');
  const [osCategory, setOsCategory]   = useState('all');
  const [hmsCategory, setHmsCategory] = useState('all');
  const [posCategory, setPosCategory] = useState('all');

  // Load products list from layout.pages.solutions zone_catalog.products
  const [products, setProducts] = useState(PRODUCTS);
  useEffect(() => {
    const catalogComponent = Array.isArray(layout?.pages?.solutions)
      ? layout.pages.solutions.find((c: any) => c.type === 'zone_catalog') : null;
    const customProducts = catalogComponent?.products || [];
    if (customProducts.length > 0) {
      setProducts(PRODUCTS.map(p => {
        const custom = customProducts.find((cp: any) => cp.id === p.id);
        return custom ? { ...p, ...custom } : p;
      }));
    } else {
      setProducts(PRODUCTS);
    }
  }, [layout]);

  // ─ Load Miracle OS zones (with builder image overrides) ─
  const [osZones, setOsZones] = useState<ZoneDefinition[]>(ZONES_DATA);
  useEffect(() => {
    const catalogComponent = Array.isArray(layout?.pages?.solutions)
      ? layout.pages.solutions.find((c: any) => c.type === 'zone_catalog') : null;
    const customZones = catalogComponent?.zones || [];
    setOsZones(ZONES_DATA.map(z => {
      const custom = customZones.find((c: any) => c.id === z.id);
      if (!custom) return z;
      return { ...z, imageUrl: custom.imageUrl || z.imageUrl, coverImageUrl: custom.coverImageUrl || z.imageUrl, seoHeadline: custom.seoHeadline || '', seoDescription: custom.seoDescription || '', carouselMedia: custom.carouselMedia || z.carouselMedia, cloudPrice: custom.cloudPrice ?? z.cloudPrice, localPrice: custom.localPrice ?? z.localPrice, features: custom.features || z.features, enabled: custom.enabled !== false };
    }).filter((z: any) => z.enabled !== false));
  }, [layout]);

  // ─ Load Miracle HMS zones (with builder overrides) ─
  const [hmsZones, setHmsZones] = useState<HmsZoneDefinition[]>(HMS_ZONES_DATA);
  useEffect(() => {
    const catalogComponentHms = Array.isArray(layout?.pages?.solutions_hms)
      ? layout.pages.solutions_hms.find((c: any) => c.type === 'zone_catalog') : null;
    const catalogComponentSolutions = Array.isArray(layout?.pages?.solutions)
      ? layout.pages.solutions.find((c: any) => c.type === 'zone_catalog') : null;
    
    const customZones = catalogComponentHms?.zones || catalogComponentSolutions?.hmsZones || [];
    setHmsZones(HMS_ZONES_DATA.map((z: HmsZoneDefinition) => {
      const custom = customZones.find((c: any) => c.id === z.id);
      if (!custom) return z;
      return { ...z, imageUrl: custom.imageUrl || z.imageUrl, coverImageUrl: custom.coverImageUrl || z.coverImageUrl, seoHeadline: custom.seoHeadline || '', seoDescription: custom.seoDescription || '', carouselMedia: custom.carouselMedia || z.carouselMedia, cloudPrice: custom.cloudPrice ?? z.cloudPrice, localPrice: custom.localPrice ?? z.localPrice, features: custom.features || z.features, enabled: custom.enabled !== false };
    }).filter((z: HmsZoneDefinition) => z.enabled !== false));
  }, [layout]);

  // ─ Load Miracle POS zones (with builder overrides) ─
  const [posZones, setPosZones] = useState<PosZoneDefinition[]>(POS_ZONES_DATA);
  useEffect(() => {
    const catalogComponentPos = Array.isArray(layout?.pages?.solutions_pos)
      ? layout.pages.solutions_pos.find((c: any) => c.type === 'zone_catalog') : null;
    const catalogComponentSolutions = Array.isArray(layout?.pages?.solutions)
      ? layout.pages.solutions.find((c: any) => c.type === 'zone_catalog') : null;
      
    const customZones = catalogComponentPos?.zones || catalogComponentSolutions?.posZones || [];
    setPosZones(POS_ZONES_DATA.map((z: PosZoneDefinition) => {
      const custom = customZones.find((c: any) => c.id === z.id);
      if (!custom) return z;
      return { ...z, imageUrl: custom.imageUrl || z.imageUrl, coverImageUrl: custom.coverImageUrl || z.coverImageUrl, seoHeadline: custom.seoHeadline || '', seoDescription: custom.seoDescription || '', carouselMedia: custom.carouselMedia || z.carouselMedia, cloudPrice: custom.cloudPrice ?? z.cloudPrice, localPrice: custom.localPrice ?? z.localPrice, features: custom.features || z.features, enabled: custom.enabled !== false };
    }).filter((z: PosZoneDefinition) => z.enabled !== false));
  }, [layout]);

  const product = products.find(p => p.id === activeProduct)!;
  const rgb = product.color === '#00FF88' ? '0,255,136' :
              product.color === '#00D4FF' ? '0,212,255' : '212,175,55';

  const OS_CATS  = [{ id: 'all', label: 'ALL ZONES' }, { id: 'hospitality', label: 'HOSPITALITY/PMS' }, { id: 'pos', label: 'F&B/RETAIL POS' }, { id: 'erp', label: 'ERP/ACCOUNTS' }, { id: 'ops', label: 'OPS/COLLABORATION' }, { id: 'admin', label: 'ADMIN/SRE' }];
  const HMS_CATS = [{ id: 'all', label: 'ALL ZONES' }, { id: 'clinical', label: 'CLINICAL OPS' }, { id: 'emergency', label: 'EMERGENCY/RERS' }, { id: 'pharmacy', label: 'PHARMACY' }, { id: 'finance', label: 'FINANCE/BILLING' }, { id: 'hr', label: 'HR & STAFF' }, { id: 'intelligence', label: 'AI & CRM' }, { id: 'portals', label: 'PORTALS' }];
  const POS_CATS = [{ id: 'all', label: 'ALL ZONES' }, { id: 'terminals', label: 'DEPT TERMINALS' }, { id: 'guest', label: 'GUEST EXPERIENCE' }, { id: 'delivery', label: 'DELIVERY' }, { id: 'management', label: 'MANAGEMENT' }, { id: 'integration', label: 'HMS BRIDGE' }];

  const filteredOs  = osZones.filter(z  => osCategory  === 'all' || z.category  === osCategory);
  const filteredHms = hmsZones.filter(z => hmsCategory === 'all' || z.category  === hmsCategory);
  const filteredPos = posZones.filter(z => posCategory  === 'all' || z.category  === posCategory);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">

      {/* ── FUTURISTIC PRODUCT SELECTOR ────────────────────────────────────── */}
      <div className="relative">
        {/* Ambient glow behind the selector */}
        <div className="absolute inset-0 rounded-3xl blur-3xl opacity-20 transition-all duration-700 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 50%, ${product.color}, transparent 70%)` }} />

        <div className="relative grid grid-cols-1 @md:grid-cols-3 gap-4 p-1">
          {products.map(prod => {
            const isActive = activeProduct === prod.id;
            const pRgb = prod.color === '#00FF88' ? '0,255,136' :
                         prod.color === '#00D4FF' ? '0,212,255' : '212,175,55';
            const activeAccentColor = isLight 
              ? (prod.id === 'os' ? '#047857' : prod.id === 'hms' ? '#0369a1' : '#db2777')
              : prod.color;

            return (
              <button
                key={prod.id}
                onClick={() => setActiveProduct(prod.id as any)}
                className="relative overflow-hidden rounded-2xl border text-left transition-all duration-500 cursor-pointer group"
                style={{
                  background: isActive 
                    ? (isLight ? `linear-gradient(135deg, rgba(${pRgb},0.08) 0%, rgba(255,255,255,0.98) 100%)` : `linear-gradient(135deg, rgba(${pRgb},0.12) 0%, rgba(0,0,0,0.6) 100%)`)
                    : (isLight ? 'rgba(255,255,255,0.6)' : 'rgba(0,0,0,0.4)'),
                  borderColor: isActive 
                    ? `rgba(${pRgb},0.6)` 
                    : (isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.06)'),
                  boxShadow: isActive 
                    ? (isLight ? `0 12px 30px -10px rgba(${pRgb},0.16), 0 4px 12px rgba(15,23,42,0.02)` : `0 0 40px rgba(${pRgb},0.2), inset 0 0 40px rgba(${pRgb},0.04)`)
                    : (isLight ? '0 4px 10px rgba(15,23,42,0.01)' : 'none'),
                  padding: '20px 24px',
                }}
              >
                {/* Scan line animation on active */}
                {isActive && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-2xl">
                    <div className="absolute left-0 right-0 h-px opacity-30 animate-[scan_3s_linear_infinite]"
                      style={{ background: `linear-gradient(90deg, transparent, ${prod.color}, transparent)` }} />
                  </div>
                )}

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 pointer-events-none">
                  <div className="absolute top-3 right-3 text-lg opacity-40">{prod.icon}</div>
                  {isActive && <div className="absolute top-0 right-0 w-px h-8 opacity-60" style={{ background: prod.color }} />}
                  {isActive && <div className="absolute top-0 right-0 h-px w-8 opacity-60" style={{ background: prod.color }} />}
                </div>

                <div className="flex flex-col gap-2">
                  {/* Badge */}
                  <span className="text-[8px] font-orbitron font-extrabold tracking-[3px] uppercase px-2 py-0.5 rounded w-fit border"
                    style={{
                      color: isActive ? activeAccentColor : (isLight ? '#475569' : '#6b7280'),
                      borderColor: isActive ? `rgba(${pRgb},0.4)` : (isLight ? 'rgba(15,23,42,0.12)' : 'rgba(255,255,255,0.08)'),
                      background: isActive ? `rgba(${pRgb},0.1)` : 'transparent',
                    }}>
                    {prod.badge}
                  </span>

                  {/* Product name */}
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{prod.icon}</span>
                    <h3 className={`text-base font-orbitron font-extrabold tracking-wide ${isLight ? 'text-slate-700' : 'text-white'}`}>{prod.name}</h3>
                  </div>

                  {/* Tagline */}
                  <p className="text-[11px] leading-relaxed transition-colors duration-300"
                    style={{ color: isActive 
                      ? (isLight ? 'rgba(15,23,42,0.9)' : 'rgba(255,255,255,0.75)') 
                      : (isLight ? 'rgba(15,23,42,0.65)' : 'rgba(255,255,255,0.35)') 
                    }}>
                    {prod.tagline}
                  </p>

                  {/* Sub stats */}
                  <p className="text-[9px] font-mono tracking-wide transition-colors duration-300"
                    style={{ color: isActive 
                      ? activeAccentColor 
                      : (isLight ? 'rgba(15,23,42,0.55)' : 'rgba(255,255,255,0.2)') 
                    }}>
                    {prod.sub}
                  </p>

                  {/* Active indicator */}
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-px flex-1 transition-all duration-500"
                      style={{ background: isActive ? `linear-gradient(90deg, ${activeAccentColor}, transparent)` : (isLight ? 'rgba(15,23,42,0.08)' : 'rgba(255,255,255,0.05)') }} />
                    <span className="text-[8px] font-orbitron font-bold transition-colors duration-300"
                      style={{ color: isActive ? activeAccentColor : (isLight ? 'rgba(15,23,42,0.45)' : 'rgba(255,255,255,0.15)') }}>
                      {isActive ? '● ACTIVE' : '○ SELECT'}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── ACTIVE PRODUCT ZONE CATALOG ───────────────────────────────────── */}
      <div className={`rounded-2xl border overflow-hidden transition-all duration-500 ${isLight ? 'bg-white border-slate-200' : 'border-white/5 bg-slate-950/40'}`}
        style={{ boxShadow: isLight ? `0 10px 30px rgba(${rgb}, 0.04)` : `0 0 0 1px rgba(${rgb},0.12), 0 0 40px rgba(${rgb},0.06)` }}>

        {/* Product header bar */}
        <div className={`p-5 @md:p-6 flex flex-col @md:flex-row gap-4 justify-between items-start @md:items-center border-b ${isLight ? 'border-slate-100 bg-slate-50/50' : 'border-white/5'}`}
          style={{ background: `linear-gradient(135deg, rgba(${rgb},0.07) 0%, transparent 60%)` }}>
          <div className="text-left">
            <div className="flex items-center gap-3 mb-1">
              <span className="text-2xl">{product.icon}</span>
              <h2 className="text-lg font-bold font-orbitron uppercase tracking-wider text-white"
                style={{ color: isLight ? '#0f172a' : 'white' }}>
                {product.name} — Sovereign Zone Catalog
              </h2>
            </div>
            <p className="text-xs max-w-2xl font-medium text-gray-400"
              style={{ color: isLight ? '#475569' : 'rgba(255,255,255,0.6)' }}>
              {product.tagline}. Explore each zone below to understand capabilities, pricing, and data flows.
            </p>
          </div>

          {(() => {
            const productAccentColor = isLight 
              ? (product.id === 'os' ? '#b45309' : product.id === 'hms' ? '#047857' : '#0369a1')
              : product.color;
            return (
              <a href={product.demoUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-orbitron font-bold transition-all duration-300 hover:-translate-y-0.5 shrink-0"
                style={{ 
                  color: productAccentColor, 
                  borderColor: isLight ? `${productAccentColor}50` : `rgba(${rgb},0.4)`, 
                  background: isLight ? `${productAccentColor}10` : `rgba(${rgb},0.08)`, 
                  boxShadow: isLight ? `0 4px 12px ${productAccentColor}15` : `0 0 16px rgba(${rgb},0.12)` 
                }}>
                {product.demoLabel}
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            );
          })()}
        </div>

        {/* Category filters */}
        <div className={`px-5 py-3 border-b flex overflow-x-auto whitespace-nowrap scrollbar-none gap-2 ${isLight ? 'border-slate-100' : 'border-white/5'}`}>
          {(activeProduct === 'os' ? OS_CATS : activeProduct === 'hms' ? HMS_CATS : POS_CATS).map(cat => {
            const activecat = activeProduct === 'os' ? osCategory : activeProduct === 'hms' ? hmsCategory : posCategory;
            const setcat = activeProduct === 'os' ? setOsCategory : activeProduct === 'hms' ? setHmsCategory : setPosCategory;
            const isOn = activecat === cat.id;
            return (
              <button key={cat.id} onClick={() => setcat(cat.id)}
                className="text-[10px] font-orbitron font-bold px-3 py-1.5 rounded-lg border transition-all duration-300 shrink-0"
                style={isOn ? { background: `rgba(${rgb},0.15)`, color: product.color, borderColor: `rgba(${rgb},0.5)`, boxShadow: `0 0 10px rgba(${rgb},0.1)` }
                            : (isLight ? { background: 'rgba(15,23,42,0.02)', color: '#64748b', borderColor: 'rgba(15,23,42,0.08)' } : { background: 'rgba(0,0,0,0.4)', color: '#9ca3af', borderColor: 'rgba(255,255,255,0.05)' })}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Zone cards grid */}
        <div className="p-5 grid grid-cols-1 @md:grid-cols-2 @lg:grid-cols-3 gap-4">
          {activeProduct === 'os' && filteredOs.map(zone => (
            <ZoneCard key={zone.id} zone={zone} accentColor={product.color}
              getImage={getOsZoneImage}
              isLight={isLight}
              onClick={() => setSelectedZoneDetail(zone)} />
          ))}
          {activeProduct === 'hms' && filteredHms.map(zone => (
            <ZoneCard key={zone.id} zone={zone} accentColor={product.color}
              getImage={getHmsZoneImage}
              isLight={isLight}
              onClick={() => setSelectedZoneDetail(zone)} />
          ))}
          {activeProduct === 'pos' && filteredPos.map(zone => (
            <ZoneCard key={zone.id} zone={zone} accentColor={product.color}
              getImage={getPosZoneImage}
              isLight={isLight}
              onClick={() => setSelectedZoneDetail(zone)} />
          ))}
        </div>
      </div>

      {/* Zone detail drawer */}
      {selectedZoneDetail && (
        <ZoneDetailDrawer
          zone={selectedZoneDetail}
          accentColor={product.color}
          getImage={activeProduct === 'os' ? getOsZoneImage : activeProduct === 'hms' ? getHmsZoneImage : getPosZoneImage}
          onClose={() => setSelectedZoneDetail(null)}
        />
      )}

      {/* Scan line keyframe */}
      <style>{`
        @keyframes scan {
          0%   { top: 0; opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
}
