'use client';
import React, { useState, useMemo } from 'react';
import {
  Building2, UtensilsCrossed, ShoppingCart, Factory, Store, Home,
  Stethoscope, Plane, BarChart2, GraduationCap, Ship, Briefcase,
  Leaf, Wrench, Scissors, CheckSquare, Square, ChevronDown,
  ChevronUp, Zap, Star, TrendingUp, Send, Check, X, Loader2,
  LayoutGrid, Globe, Shield, Server, Activity, Cpu, Lock, Terminal
} from 'lucide-react';
import { ZONES_DATA, ZoneDefinition } from '../lib/zonesData';

/* ─────────────────────────────────────────────────────────────────
   Enterprise Type → Recommended Zone IDs  (from Adoption Matrix)
───────────────────────────────────────────────────────────────── */
const ENTERPRISE_TYPES = [
  {
    id: 'luxury_hotel',
    label: 'Luxury Hotel / Resort',
    icon: Building2,
    color: '#00f2ff',
    desc: '5-star full-service property',
    zones: ZONES_DATA.map(z => z.id), // ALL zones
    aiScore: 5,
  },
  {
    id: 'boutique_hotel',
    label: 'Boutique Hotel / Inn',
    icon: Home,
    color: '#7c3aed',
    desc: '2–4 star lean property',
    zones: ['Z-07','Z-05','Z-06','Z-08','Z-09','Z-11','Z-12','Z-16','Z-17','Z-18','Z-19','Z-10','Z-25','Z-GUEST','Z-31'],
    aiScore: 4,
  },
  {
    id: 'restaurant',
    label: 'Restaurant / F&B Chain',
    icon: UtensilsCrossed,
    color: '#f59e0b',
    desc: 'Dining, QSR, café, cloud kitchen',
    zones: ['Z-06','Z-29','Z-12','Z-11','Z-11B','Z-09','Z-16','Z-18','Z-19','Z-25','Z-POSADMIN'],
    aiScore: 4,
  },
  {
    id: 'supermarket',
    label: 'Supershop / Hypermarket',
    icon: ShoppingCart,
    color: '#10b981',
    desc: 'Supermarket, hypermarket, convenience',
    zones: ['Z-06','Z-12','Z-11','Z-11B','Z-09','Z-18','Z-28','Z-19','Z-16','Z-25','Z-31'],
    aiScore: 5,
  },
  {
    id: 'manufacturer',
    label: 'Manufacturer / Factory',
    icon: Factory,
    color: '#64748b',
    desc: 'Production, assembly, industrial',
    zones: ['Z-12','Z-11','Z-11B','Z-11C','Z-09','Z-18','Z-16','Z-17','Z-19','Z-20','Z-23','Z-26','Z-31'],
    aiScore: 4,
  },
  {
    id: 'retail_chain',
    label: 'Retail Chain / Franchise',
    icon: Store,
    color: '#ec4899',
    desc: 'Multi-branch retail, franchise',
    zones: ['Z-06','Z-12','Z-11','Z-11B','Z-09','Z-18','Z-28','Z-10','Z-25','Z-19','Z-30','Z-31'],
    aiScore: 5,
  },
  {
    id: 'real_estate',
    label: 'Real Estate / Developer',
    icon: LayoutGrid,
    color: '#f97316',
    desc: 'Property developer, PMS, investors',
    zones: ['Z-30','Z-11','Z-11B','Z-11C','Z-09','Z-18','Z-19','Z-26','Z-16','Z-20','Z-AUDIT','Z-31'],
    aiScore: 5,
  },
  {
    id: 'healthcare',
    label: 'Healthcare / Hospital',
    icon: Stethoscope,
    color: '#06b6d4',
    desc: 'Clinic, hospital, polyclinic',
    zones: ['Z-07','Z-05','Z-09','Z-11','Z-11B','Z-12','Z-16','Z-17','Z-18','Z-19','Z-27','Z-GUEST','Z-AUDIT','Z-31'],
    aiScore: 4,
  },
  {
    id: 'travel_agency',
    label: 'Travel Agency / Tour Op',
    icon: Plane,
    color: '#818cf8',
    desc: 'Travel agency, tour operator, OTA',
    zones: ['Z-05','Z-06','Z-10','Z-11','Z-11B','Z-09','Z-26','Z-18','Z-25','Z-31'],
    aiScore: 3,
  },
  {
    id: 'financial_services',
    label: 'Financial Services / CA',
    icon: BarChart2,
    color: '#fbbf24',
    desc: 'Accounting firm, CA, fintech',
    zones: ['Z-11','Z-11B','Z-11C','Z-09','Z-18','Z-19','Z-AUDIT','Z-20','Z-31'],
    aiScore: 5,
  },
  {
    id: 'education',
    label: 'Education / University',
    icon: GraduationCap,
    color: '#34d399',
    desc: 'School, university, training center',
    zones: ['Z-05','Z-07','Z-09','Z-11','Z-11B','Z-12','Z-16','Z-18','Z-19','Z-20','Z-GUEST','Z-31'],
    aiScore: 4,
  },
  {
    id: 'maritime',
    label: 'Maritime / Logistics',
    icon: Ship,
    color: '#38bdf8',
    desc: 'Shipping, cargo, logistics',
    zones: ['Z-07','Z-26','Z-12','Z-11','Z-11B','Z-09','Z-16','Z-17','Z-18','Z-19','Z-AUDIT','Z-31'],
    aiScore: 4,
  },
  {
    id: 'corporate',
    label: 'Corporate Office / Law Firm',
    icon: Briefcase,
    color: '#a78bfa',
    desc: 'Corporate HQ, law firm, consulting',
    zones: ['Z-09','Z-11','Z-11B','Z-11C','Z-18','Z-19','Z-20','Z-AUDIT','Z-31'],
    aiScore: 4,
  },
  {
    id: 'agri',
    label: 'Agri-Business / Supplier',
    icon: Leaf,
    color: '#4ade80',
    desc: 'Agriculture, food production, supply chain',
    zones: ['Z-12','Z-11','Z-11B','Z-09','Z-26','Z-16','Z-19','Z-31'],
    aiScore: 3,
  },
  {
    id: 'workshop',
    label: 'After-Sales / Workshop',
    icon: Wrench,
    color: '#fb923c',
    desc: 'Service center, maintenance, repair',
    zones: ['Z-07','Z-16','Z-17','Z-12','Z-11','Z-09','Z-18','Z-19','Z-AUDIT','Z-31'],
    aiScore: 4,
  },
  {
    id: 'garment',
    label: 'Garment / Fashion',
    icon: Scissors,
    color: '#f472b6',
    desc: 'Textile, fashion, manufacturing',
    zones: ['Z-12','Z-11','Z-11B','Z-09','Z-26','Z-28','Z-06','Z-16','Z-19','Z-31'],
    aiScore: 4,
  },
];

const CATEGORY_META: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  hospitality: { label: 'Hospitality & PMS',    color: '#00f2ff', icon: Building2 },
  pos:         { label: 'POS & F&B Retail',      color: '#f59e0b', icon: ShoppingCart },
  erp:         { label: 'ERP, Accounts & HR',    color: '#7c3aed', icon: BarChart2 },
  ops:         { label: 'Operations & Collab',   color: '#10b981', icon: Activity },
  admin:       { label: 'Admin & Infrastructure',color: '#64748b', icon: Server },
  addon:       { label: 'Standalone Add-On Products', color: '#f97316', icon: Globe },
};

const ICON_MAP: Record<string, React.ElementType> = {
  activity: Activity, globe: Globe, lock: Lock,
  server: Server, shield: Shield, cpu: Cpu, terminal: Terminal,
};

const VAT = 0.20;
const PRICE_OPTIONS = [
  { id: 'monthly',    label: 'Cloud Monthly',  period: '/mo',        perZone: 150, discount: 0 },
  { id: 'yearly',     label: 'Cloud Yearly',   period: '/yr',        perZone: 1400, discount: 0.30 },
  { id: 'local',      label: 'Local License',  period: ' one-off',   perZone: 1200, discount: 0 },
];

/* ─────────────────────────────────────────────────────────────────
   Main Component
───────────────────────────────────────────────────────────────── */
export default function EnterprisePlanBuilder({ saveCrmLead }: { saveCrmLead?: Function }) {
  const [step, setStep] = useState<1|2|3>(1);
  const [selectedType, setSelectedType] = useState<string | null>(null);
  const [selectedZones, setSelectedZones] = useState<Set<string>>(new Set());
  const [priceOption, setPriceOption] = useState('monthly');
  const [expandedCats, setExpandedCats] = useState<Set<string>>(new Set(['hospitality','pos','erp','ops','admin']));

  // AGI Dynamic UI Sync listener
  React.useEffect(() => {
    const handleAgiSync = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (!customEvent.detail) return;
      const { zones, industry } = customEvent.detail;
      
      if (zones && Array.isArray(zones)) {
        const matched = ZONES_DATA.filter(z => 
          zones.includes(z.id) || 
          zones.includes(z.code) || 
          zones.includes(z.code.replace('Z-', ''))
        ).map(z => z.id);
        
        if (matched.length > 0) {
          setSelectedZones(new Set(matched));
        }
      }
      if (industry) {
        const foundType = ENTERPRISE_TYPES.find(et => et.id === industry);
        if (foundType) {
          setSelectedType(industry);
          if (!zones || zones.length === 0) {
            setSelectedZones(new Set(foundType.zones.filter(id => ZONES_DATA.find(z => z.id === id))));
          }
        }
      }
      setStep(2);
      setExpandedCats(new Set(['hospitality','pos','erp','ops','admin']));
    };

    window.addEventListener('miracle-ai-sync-zones', handleAgiSync);
    return () => window.removeEventListener('miracle-ai-sync-zones', handleAgiSync);
  }, []);

  // Quote form
  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [company, setCompany] = useState('');
  const [phone,   setPhone]   = useState('');
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const launchCustomDemo = async () => {
    if (!name || !email || !company || !phone) {
      alert('Please fill in all contact details (Name, Company, Email, Phone) first to personalize your demo.');
      return;
    }
    setDemoLoading(true);
    try {
      const zonesList = Array.from(selectedZones);
      const planType = ENTERPRISE_TYPES.find(e => e.id === selectedType)?.label || 'Custom';
      const res = await fetch('/api/miracle-advisor/capture-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          visitor_name: name,
          whatsapp: phone,
          enterprise_name: company,
          enterprise_size: 'Not specified',
          business_type: priceOption === 'local' ? 'On-Premises Local' : 'Cloud SaaS',
          recommended_zones: zonesList,
          conversation_summary: `User manually built a custom plan using EnterprisePlanBuilder (Industry: ${planType}) with ${zoneCount} zones. Est: $${total.toLocaleString()} USD.`,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.tour_url) {
        throw new Error(data.error || 'Failed to generate custom demo.');
      }

      window.location.href = data.tour_url;
    } catch (err: any) {
      alert(err.message || 'Error launching custom demo. Please try again.');
      setDemoLoading(false);
    }
  };

  const pricing  = PRICE_OPTIONS.find(p => p.id === priceOption)!;
  const zoneCount = selectedZones.size;
  const subtotal = zoneCount * pricing.perZone + (priceOption === 'local' ? 5000 : 0);
  const discountAmt = Math.round(subtotal * pricing.discount);
  const net = subtotal - discountAmt;
  const vat = Math.round(net * VAT);
  const total = net + vat;

  const grouped = useMemo(() => {
    const g: Record<string, ZoneDefinition[]> = {};
    for (const z of ZONES_DATA) {
      if (!g[z.category]) g[z.category] = [];
      g[z.category].push(z);
    }
    return g;
  }, []);

  const pickType = (typeId: string) => {
    const et = ENTERPRISE_TYPES.find(e => e.id === typeId)!;
    setSelectedType(typeId);
    setSelectedZones(new Set(et.zones.filter(id => ZONES_DATA.find(z => z.id === id))));
    setStep(2);
  };

  const toggleZone = (id: string) => {
    setSelectedZones(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const toggleCatAll = (cat: string) => {
    const ids = (grouped[cat] || []).map(z => z.id);
    const allOn = ids.every(id => selectedZones.has(id));
    setSelectedZones(prev => {
      const n = new Set(prev);
      allOn ? ids.forEach(id => n.delete(id)) : ids.forEach(id => n.add(id));
      return n;
    });
  };

  const toggleCatExpand = (cat: string) => {
    setExpandedCats(prev => {
      const n = new Set(prev);
      n.has(cat) ? n.delete(cat) : n.add(cat);
      return n;
    });
  };

  const handleSubmit = async () => {
    if (!name || !email || !company) return;
    setSending(true);
    try {
      const zoneList = ZONES_DATA.filter(z => selectedZones.has(z.id)).map(z => z.name).join(', ');
      const planType = ENTERPRISE_TYPES.find(e => e.id === selectedType)?.label || 'Custom';
      await saveCrmLead?.({
        name, email, phone, company_name: company,
        enterprise_type: planType,
        message: `Enterprise Plan Builder Quote — ${zoneCount} zones selected (${pricing.label}). Zones: ${zoneList}. Total: $${total.toLocaleString()}`,
        source: 'plan_builder',
      });
      setSent(true);
    } catch { /* non-critical */ }
    setSending(false);
  };

  /* ── STEP 1: Enterprise Type Picker ── */
  if (step === 1) return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #020c18 0%, #040a14 100%)' }}>
      {/* Header */}
      <div className="text-center py-14 px-4">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest"
          style={{ border: '1px solid rgba(0,242,255,0.2)', color: '#00f2ff', background: 'rgba(0,242,255,0.05)' }}>
          <Zap size={11} /> AI ZONE RECOMMENDATION ENGINE
        </div>
        <h2 className="text-3xl @md:text-4xl font-bold text-white mb-3">
          Build Your Enterprise Plan
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto text-sm leading-relaxed">
          Select your enterprise type and our AI instantly recommends the exact Miracle OS zones you need.
          Then customise and get a live price — in seconds.
        </p>
      </div>

      {/* Enterprise grid */}
      <div className="max-w-6xl mx-auto px-4 pb-20 grid grid-cols-2 @sm:grid-cols-3 @lg:grid-cols-4 gap-4">
        {ENTERPRISE_TYPES.map(et => {
          const Icon = et.icon;
          return (
            <button
              key={et.id}
              onClick={() => pickType(et.id)}
              className="group text-left rounded-xl p-4 transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: 'rgba(255,255,255,0.03)',
                border: `1px solid rgba(255,255,255,0.07)`,
                cursor: 'pointer',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLElement).style.border = `1px solid ${et.color}55`;
                (e.currentTarget as HTMLElement).style.background = `${et.color}08`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLElement).style.border = '1px solid rgba(255,255,255,0.07)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.03)';
              }}
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
                style={{ background: `${et.color}18`, border: `1px solid ${et.color}30` }}>
                <Icon size={18} style={{ color: et.color }} />
              </div>
              <div className="font-semibold text-white text-sm leading-snug mb-1">{et.label}</div>
              <div className="text-xs text-slate-500">{et.desc}</div>
              <div className="flex items-center gap-1 mt-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={9}
                    style={{ color: i < et.aiScore ? et.color : '#334155', fill: i < et.aiScore ? et.color : 'none' }} />
                ))}
                <span className="text-[10px] text-slate-500 ml-1">AI fit</span>
              </div>
              <div className="text-[10px] mt-1.5" style={{ color: et.color }}>
                {et.zones.length === ZONES_DATA.length ? 'All zones' : `${et.zones.filter(id => ZONES_DATA.find(z => z.id === id)).length} zones recommended`}
              </div>
            </button>
          );
        })}

        {/* Custom build card */}
        <button
          onClick={() => { setSelectedType(null); setSelectedZones(new Set()); setStep(2); }}
          className="text-left rounded-xl p-4 transition-all duration-200 hover:scale-[1.03]"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1.5px dashed rgba(255,255,255,0.12)', cursor: 'pointer' }}
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <LayoutGrid size={18} className="text-slate-400" />
          </div>
          <div className="font-semibold text-white text-sm mb-1">Custom Build</div>
          <div className="text-xs text-slate-500">Pick zones manually from scratch</div>
          <div className="text-[10px] mt-2 text-slate-500">0 zones pre-selected</div>
        </button>
      </div>
    </div>
  );

  /* ── STEP 2: Zone Picker ── */
  if (step === 2) {
    const selectedType_ = ENTERPRISE_TYPES.find(e => e.id === selectedType);
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #020c18 0%, #040a14 100%)' }}>
        {/* Header bar */}
        <div className="sticky top-0 z-30 px-4 py-3 flex items-center justify-between gap-4"
          style={{ background: 'rgba(2,12,24,0.95)', borderBottom: '1px solid rgba(0,242,255,0.1)', backdropFilter: 'blur(12px)' }}>
          <button onClick={() => setStep(1)} className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2">
            ← Back
          </button>
          <div className="flex-1 text-center">
            {selectedType_ ? (
              <span className="text-white font-semibold text-sm">{selectedType_.label}</span>
            ) : (
              <span className="text-white font-semibold text-sm">Custom Build</span>
            )}
          </div>
          <button
            onClick={() => setStep(3)}
            disabled={selectedZones.size === 0}
            className="px-4 py-2 rounded-lg text-sm font-semibold transition-all"
            style={{
              background: selectedZones.size > 0 ? 'rgba(0,242,255,0.15)' : 'rgba(255,255,255,0.04)',
              color: selectedZones.size > 0 ? '#00f2ff' : '#475569',
              border: `1px solid ${selectedZones.size > 0 ? 'rgba(0,242,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
              cursor: selectedZones.size > 0 ? 'pointer' : 'not-allowed',
            }}
          >
            Next → ({selectedZones.size} zones)
          </button>
        </div>

        {/* Pricing toggle */}
        <div className="max-w-6xl mx-auto px-4 pt-6 pb-2 flex flex-wrap gap-2 items-center">
          <span className="text-slate-400 text-xs font-mono tracking-wider mr-2">PRICING MODEL:</span>
          {PRICE_OPTIONS.map(p => (
            <button
              key={p.id}
              onClick={() => setPriceOption(p.id)}
              className="px-3 py-1.5 rounded-lg text-xs font-mono transition-all"
              style={{
                background: priceOption === p.id ? 'rgba(0,242,255,0.15)' : 'rgba(255,255,255,0.04)',
                color: priceOption === p.id ? '#00f2ff' : '#94a3b8',
                border: `1px solid ${priceOption === p.id ? 'rgba(0,242,255,0.4)' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              {p.label}
              {p.discount > 0 && <span className="ml-1 text-green-400">−{p.discount * 100}%</span>}
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2">
            <button onClick={() => setSelectedZones(new Set(ZONES_DATA.map(z => z.id)))}
              className="text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              Select All
            </button>
            <button onClick={() => setSelectedZones(new Set())}
              className="text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg"
              style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
              Clear All
            </button>
          </div>
        </div>

        {/* Two-col layout: zone picker + live price panel */}
        <div className="max-w-6xl mx-auto px-4 pb-20 flex flex-col @lg:flex-row gap-6 pt-4">
          {/* Zone picker */}
          <div className="flex-1 space-y-4">
            {Object.entries(grouped).map(([cat, zones]) => {
              const meta = CATEGORY_META[cat] || { label: cat, color: '#94a3b8', icon: Server };
              const CatIcon = meta.icon;
              const catSelectedCount = zones.filter(z => selectedZones.has(z.id)).length;
              const allCatSelected = catSelectedCount === zones.length;
              const expanded = expandedCats.has(cat);

              return (
                <div key={cat} className="rounded-xl overflow-hidden"
                  style={{ border: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.02)' }}>
                  {/* Category header */}
                  <div className="flex items-center justify-between px-4 py-3 cursor-pointer"
                    style={{ borderBottom: expanded ? '1px solid rgba(255,255,255,0.06)' : 'none', background: 'rgba(255,255,255,0.02)' }}
                    onClick={() => toggleCatExpand(cat)}>
                    <div className="flex items-center gap-3">
                      {React.createElement(meta.icon, { size: 14, style: { color: meta.color } })}
                      <span className="font-semibold text-white text-sm">{meta.label}</span>
                      <span className="text-xs px-2 py-0.5 rounded-full"
                        style={{ background: `${meta.color}18`, color: meta.color }}>
                        {catSelectedCount}/{zones.length}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={e => { e.stopPropagation(); toggleCatAll(cat); }}
                        className="text-xs transition-colors"
                        style={{ color: allCatSelected ? '#00f2ff' : '#64748b' }}>
                        {allCatSelected ? 'Deselect all' : 'Select all'}
                      </button>
                      {expanded ? <ChevronUp size={14} className="text-slate-500" /> : <ChevronDown size={14} className="text-slate-500" />}
                    </div>
                  </div>

                  {/* Zone cards grid */}
                  {expanded && (
                    <div className="grid grid-cols-1 @sm:grid-cols-2 gap-0">
                      {zones.map((zone, idx) => {
                        const on = selectedZones.has(zone.id);
                        const ZIcon = ICON_MAP[zone.icon] || Server;
                        const price = priceOption === 'local' ? zone.localPrice : zone.cloudPrice;
                        return (
                          <button
                            key={zone.id}
                            onClick={() => toggleZone(zone.id)}
                            className="text-left p-4 transition-all duration-150"
                            style={{
                              background: on ? `${meta.color}08` : 'transparent',
                              borderLeft: on ? `2px solid ${meta.color}` : '2px solid transparent',
                              borderBottom: idx < zones.length - 2 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                            }}
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-0.5 shrink-0">
                                {on
                                  ? <CheckSquare size={16} style={{ color: meta.color }} />
                                  : <Square size={16} className="text-slate-600" />
                                }
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-0.5">
                                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                                    style={{ background: `${meta.color}15`, color: meta.color }}>
                                    {zone.code}
                                  </span>
                                  <span className="text-white text-sm font-medium truncate">{zone.name}</span>
                                </div>
                                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">{zone.pitch.slice(0, 90)}…</p>
                                {price !== undefined && price > 0 && (
                                  <span className="text-xs mt-1 inline-block" style={{ color: on ? meta.color : '#64748b' }}>
                                    ${price}{priceOption === 'local' ? ' one-off' : '/mo'}
                                  </span>
                                )}
                                {price === 0 && (
                                  <span className="text-xs mt-1 inline-block text-slate-600">Included</span>
                                )}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Live price panel */}
          <div className="@lg:w-80 @lg:sticky @lg:top-20 @lg:self-start">
            <div className="rounded-xl p-5 space-y-4"
              style={{ background: 'rgba(0,242,255,0.04)', border: '1px solid rgba(0,242,255,0.15)' }}>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono tracking-widest text-slate-400">YOUR PLAN</span>
                <span className="text-xs px-2 py-1 rounded-full"
                  style={{ background: 'rgba(0,242,255,0.1)', color: '#00f2ff' }}>
                  {zoneCount} zones
                </span>
              </div>

              {selectedType_ && (
                <div className="flex items-center gap-2 py-2 border-y"
                  style={{ borderColor: 'rgba(255,255,255,0.07)' }}>
                  <selectedType_.icon size={14} style={{ color: selectedType_.color }} />
                  <span className="text-sm text-white font-medium">{selectedType_.label}</span>
                </div>
              )}

              {/* Price breakdown */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>{zoneCount} zones × ${pricing.perZone.toLocaleString()}</span>
                  <span className="text-white">${(zoneCount * pricing.perZone).toLocaleString()}</span>
                </div>
                {priceOption === 'local' && (
                  <div className="flex justify-between text-slate-400">
                    <span>Installation fee</span>
                    <span className="text-white">$5,000</span>
                  </div>
                )}
                {pricing.discount > 0 && (
                  <div className="flex justify-between text-green-400">
                    <span>Discount (−{pricing.discount * 100}%)</span>
                    <span>−${discountAmt.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-400">
                  <span>VAT (20%)</span>
                  <span className="text-white">${vat.toLocaleString()}</span>
                </div>
                <div className="flex justify-between pt-2 font-bold border-t"
                  style={{ borderColor: 'rgba(0,242,255,0.2)' }}>
                  <span className="text-white">Total</span>
                  <span style={{ color: '#00f2ff', fontSize: '1.1rem' }}>
                    ${total.toLocaleString()}<span className="text-xs font-normal text-slate-400">{pricing.period}</span>
                  </span>
                </div>
              </div>

              {zoneCount === 0 ? (
                <p className="text-slate-500 text-xs text-center py-2">Select zones to see pricing</p>
              ) : (
                <button
                  onClick={() => setStep(3)}
                  className="w-full py-3 rounded-lg font-semibold text-sm transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg, rgba(0,242,255,0.2), rgba(99,102,241,0.2))', color: '#00f2ff', border: '1px solid rgba(0,242,255,0.3)' }}>
                  Get This Quote →
                </button>
              )}

              {/* Selected zones mini list */}
              {zoneCount > 0 && (
                <div className="max-h-40 overflow-y-auto space-y-1 pt-2 border-t"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  {ZONES_DATA.filter(z => selectedZones.has(z.id)).map(z => (
                    <div key={z.id} className="flex items-center justify-between text-xs">
                      <span className="text-slate-400 truncate">{z.name}</span>
                      <button onClick={() => toggleZone(z.id)}
                        className="text-slate-600 hover:text-red-400 transition-colors shrink-0 ml-2">
                        <X size={11} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ── STEP 3: Quote Form ── */
  return (
    <div className="min-h-screen flex items-start justify-center pt-12 px-4 pb-20"
      style={{ background: 'linear-gradient(180deg, #020c18 0%, #040a14 100%)' }}>
      <div className="w-full max-w-2xl">
        <button onClick={() => setStep(2)} className="text-slate-400 hover:text-white transition-colors text-sm flex items-center gap-2 mb-8">
          ← Edit Zones
        </button>

        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid rgba(0,242,255,0.15)', background: 'rgba(4,4,14,0.95)' }}>
          {/* Summary header */}
          <div className="px-6 py-5" style={{ background: 'linear-gradient(90deg, rgba(0,242,255,0.06), rgba(99,102,241,0.04))', borderBottom: '1px solid rgba(0,242,255,0.1)' }}>
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono tracking-widest text-slate-400">ENTERPRISE PLAN QUOTE</span>
              <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(0,242,255,0.1)', color: '#00f2ff' }}>
                {zoneCount} zones · {pricing.label}
              </span>
            </div>
            <div className="flex items-end gap-3">
              <span className="text-3xl font-bold text-white">${total.toLocaleString()}</span>
              <span className="text-slate-400 mb-1">{pricing.period}</span>
              <span className="text-slate-500 text-sm mb-1">+ VAT incl.</span>
            </div>
            {ENTERPRISE_TYPES.find(e => e.id === selectedType) && (
              <div className="flex items-center gap-2 mt-2">
                {(() => { const et = ENTERPRISE_TYPES.find(e => e.id === selectedType)!; const Icon = et.icon;
                  return <><Icon size={12} style={{ color: et.color }} /><span className="text-xs text-slate-400">{et.label}</span></>;
                })()}
              </div>
            )}
          </div>

          {/* Selected zones summary */}
          <div className="px-6 py-4" style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-xs font-mono tracking-widest text-slate-500 mb-3">SELECTED ZONES</p>
            <div className="flex flex-wrap gap-2">
              {ZONES_DATA.filter(z => selectedZones.has(z.id)).map(z => (
                <span key={z.id} className="text-xs px-2 py-1 rounded-full"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#94a3b8' }}>
                  {z.code}
                </span>
              ))}
            </div>
          </div>

          {/* Form */}
          {!sent ? (
            <div className="px-6 py-6 space-y-4">
              <p className="text-white font-semibold text-sm">Get your personalised quote delivered</p>
              <div className="grid grid-cols-1 @sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name *', value: name, set: setName, ph: 'John Smith' },
                  { label: 'Company Name *', value: company, set: setCompany, ph: 'Acme Corp' },
                  { label: 'Email Address *', value: email, set: setEmail, ph: 'john@company.com' },
                  { label: 'Phone / WhatsApp', value: phone, set: setPhone, ph: '+1 555 000 0000' },
                ].map(f => (
                  <div key={f.label}>
                    <label className="block text-xs text-slate-400 mb-1.5">{f.label}</label>
                    <input
                      value={f.value}
                      onChange={e => f.set(e.target.value)}
                      placeholder={f.ph}
                      className="w-full px-3 py-2.5 rounded-lg text-sm text-white placeholder-slate-600 outline-none transition-all"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                      onFocus={e => (e.target.style.borderColor = 'rgba(0,242,255,0.4)')}
                      onBlur={e => (e.target.style.borderColor = 'rgba(255,255,255,0.08)')}
                    />
                  </div>
                ))}
              </div>

              <button
                onClick={handleSubmit}
                disabled={sending || !name || !email || !company}
                className="w-full py-3.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                style={{
                  background: (name && email && company) ? 'linear-gradient(135deg, rgba(0,242,255,0.25), rgba(99,102,241,0.2))' : 'rgba(255,255,255,0.04)',
                  color: (name && email && company) ? '#00f2ff' : '#475569',
                  border: `1px solid ${(name && email && company) ? 'rgba(0,242,255,0.4)' : 'rgba(255,255,255,0.06)'}`,
                }}>
                {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                {sending ? 'Sending...' : 'Send My Quote Request'}
              </button>

              <div className="flex items-center gap-3 my-4">
                <div className="flex-1 h-px bg-white/5" />
                <span className="text-[8px] font-mono text-slate-600 uppercase tracking-widest">or preview your zones instantly</span>
                <div className="flex-1 h-px bg-white/5" />
              </div>

              <button
                type="button"
                onClick={launchCustomDemo}
                disabled={demoLoading || !name || !email || !company || !phone}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white font-mono font-bold text-sm py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.25)] cursor-pointer"
              >
                {demoLoading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> LAUNCHING DEMO…</>
                ) : (
                  <><Zap className="w-4 h-4 text-cyan-300" /> TRY YOUR CUSTOM DEMO NOW</>
                )}
              </button>

              <p className="text-xs text-center text-slate-600">Our team will contact you within 24 hours with a detailed proposal.</p>
            </div>
          ) : (
            <div className="px-6 py-12 text-center">
              <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
                style={{ background: 'rgba(0,242,255,0.1)', border: '1px solid rgba(0,242,255,0.3)' }}>
                <Check size={24} style={{ color: '#00f2ff' }} />
              </div>
              <h3 className="text-white font-bold text-lg mb-2">Quote Sent!</h3>
              <p className="text-slate-400 text-sm mb-6">We've received your custom enterprise plan. Our team will reach out to <span className="text-white">{email}</span> within 24 hours.</p>
              <div className="inline-flex items-center gap-2 text-sm px-4 py-2 rounded-lg"
                style={{ background: 'rgba(0,242,255,0.08)', color: '#00f2ff', border: '1px solid rgba(0,242,255,0.2)' }}>
                <TrendingUp size={14} /> {zoneCount} zones · ${total.toLocaleString()} {pricing.period}
              </div>

              <div className="mt-6 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={launchCustomDemo}
                  disabled={demoLoading}
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-indigo-600 hover:from-cyan-500 hover:to-indigo-500 disabled:opacity-50 text-white font-mono font-bold text-sm py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.25)] cursor-pointer"
                >
                  {demoLoading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> LAUNCHING DEMO…</>
                  ) : (
                    <><Zap className="w-4 h-4 text-cyan-300" /> START MY CUSTOM DEMO NOW</>
                  )}
                </button>
              </div>

              <div className="mt-6">
                <button onClick={() => { setStep(1); setSent(false); setSelectedZones(new Set()); setSelectedType(null); setName(''); setEmail(''); setCompany(''); setPhone(''); }}
                  className="text-slate-400 hover:text-white transition-colors text-sm cursor-pointer">
                  Build another plan →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
