'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Terminal, Cpu, Database, Play, Layers, HelpCircle, User, Zap, Wallet, History, ArrowRight, CheckCircle2 } from 'lucide-react';

const INDUSTRIES = [
  { id: "cinema",      label: "Cinema & Netflix OS",     icon: "🎬", color: "#c026d3", desc: "Showtimes, screenings, concession POS, tickets" },
  { id: "hotel",       label: "Hotel & Hospitality OS",   icon: "🏨", color: "#7c3aed", desc: "Reservations, check-in/out, room matrix" },
  { id: "restaurant",  label: "Restaurant & F&B OS",      icon: "🍽️", color: "#f59e0b", desc: "Menu management, table maps, KDS, orders" },
  { id: "hospital",    label: "Hospital Management OS",   icon: "🏥", color: "#06b6d4", desc: "Patient records, doctor schedules, billing" },
  { id: "clinic",      label: "Medical Clinic OS",        icon: "🩺", color: "#0891b2", desc: "General practice, optical, physiotherapy" },
  { id: "spa",         label: "Spa & Wellness OS",        icon: "💆", color: "#db2777", desc: "Aesthetic salon, treatments, bookings" },
  { id: "gym",         label: "Gym & Fitness OS",         icon: "💪", color: "#dc2626", desc: "Member tracking, trainer scheds, workouts" },
  { id: "retail",      label: "Retail & Commerce OS",      icon: "🛒", color: "#10b981", desc: "Supermarkets, shops, inventory, sales" },
  { id: "pharmacy",    label: "Pharmacy OS",              icon: "💊", color: "#0284c7", desc: "Prescription checking, OTC sales, DEA audit" },
  { id: "cafe",        label: "Cafe & Coffee Shop OS",    icon: "☕", color: "#92400e", desc: "Barista workflow, QR menus, snack display" },
  { id: "bakery",      label: "Bakery & Pastry OS",       icon: "🥐", color: "#d97706", desc: "Sourdough tracking, hot bread orders" },
  { id: "property",    label: "Property Management OS",   icon: "🏢", color: "#0ea5e9", desc: "Tenants, lease agreements, maintenance" },
  { id: "school",      label: "Education OS",             icon: "🎓", color: "#7c3aed", desc: "Academics, school schedules, directories" },
  { id: "library",     label: "Library OS",               icon: "📚", color: "#7c3aed", desc: "Lending,Dewey lookup, cataloging" },
  { id: "logistics",   label: "Warehouse & Fleet OS",     icon: "🚛", color: "#4b5563", desc: "Fulfillment, supply chain, driver portal" },
  { id: "car_rental",  label: "Car Rental & Garage OS",   icon: "🚗", color: "#0f766e", desc: "Fleet booking, workshop maintenance" },
  { id: "dental",      label: "Dental Clinic OS",         icon: "🦷", color: "#0d9488", desc: "Teeth matrix mapping, dental patient logs" },
  { id: "laundry",     label: "Laundry & Dry Clean OS",   icon: "🧺", color: "#2563eb", desc: "Wash & fold, delivery, linen services" },
  { id: "vet",         label: "Veterinary Clinic OS",     icon: "🐕", color: "#15803d", desc: "Animal records, pet care operations" },
  { id: "travel",      label: "Travel Agency OS",         icon: "🏝️", color: "#0284c7", desc: "Tour packs, flight bookings, itineraries" },
  { id: "construction",label: "Construction OS",          icon: "🏗️", color: "#b45309", desc: "Subcontractors, site costing, inventory" },
  { id: "co_working",  label: "Co-working Space OS",      icon: "🛋️", color: "#6366f1", desc: "Meeting room grids, hot desk check-ins" }
];

export default function MaasLandingPage() {
  const router = useRouter();

  // Form State
  const [email, setEmail] = useState("admin@vigilantitsolution.com");
  const [selectedIndustry, setSelectedIndustry] = useState("cinema");
  const [brandName, setBrandName] = useState("");
  const [brandLogo, setBrandLogo] = useState("");
  const [brandAddress, setBrandAddress] = useState("");
  const [brandPhone, setBrandPhone] = useState("");
  const [prompt, setPrompt] = useState("");

  // Telemetry State
  const [balance, setBalance] = useState<number | null>(null);
  const [recentJobs, setRecentJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState({ text: "", isError: false });

  // Load telemetry data on mount and email change
  useEffect(() => {
    fetchClientBalance();
    fetchRecentJobs();
    const interval = setInterval(fetchRecentJobs, 6000);
    return () => clearInterval(interval);
  }, [email]);

  const fetchClientBalance = async () => {
    if (!email) return;
    try {
      const res = await fetch(`http://localhost:9000/api/client/balance?email=${encodeURIComponent(email)}`);
      if (res.ok) {
        const data = await res.json();
        setBalance(data.balance);
      }
    } catch (err) {
      console.error("Failed to fetch balance", err);
    }
  };

  const fetchRecentJobs = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/jobs/recent");
      if (res.ok) {
        const data = await res.json();
        setRecentJobs(data);
      }
    } catch (err) {
      console.error("Failed to fetch jobs", err);
    }
  };

  const handleTopup = async () => {
    try {
      const res = await fetch("http://localhost:9000/api/client/topup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, amount: 500 })
      });
      if (res.ok) {
        const data = await res.json();
        setBalance(data.new_balance);
        setMsg({ text: "Account topped up with 500 AGI tokens!", isError: false });
        fetchRecentJobs();
      }
    } catch (err) {
      setMsg({ text: "Top-up connection failed", isError: true });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setMsg({ text: "Please enter your system specifications in the prompt.", isError: true });
      return;
    }

    setSubmitting(true);
    setMsg({ text: "", isError: false });

    // Build the final prompt by including the selected industry name if not explicitly written
    const combinedPrompt = prompt.toLowerCase().includes(selectedIndustry)
      ? prompt
      : `Industry: ${selectedIndustry}. ${prompt}`;

    try {
      const res = await fetch("http://localhost:9000/api/jobs/submit_architect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: combinedPrompt,
          brand_name: brandName || undefined,
          brand_logo: brandLogo || undefined,
          brand_address: brandAddress || undefined,
          brand_phone: brandPhone || undefined,
          client_email: email
        })
      });

      if (res.ok) {
        const data = await res.json();
        setMsg({ text: `Job submitted successfully! Job ID: #${data.job_id}`, isError: false });
        // Redirect to live swarm portal for this job
        router.push(`/maas/portal/${data.job_id}`);
      } else {
        const errData = await res.json();
        setMsg({ text: errData.detail || "Build request rejected by dispatcher.", isError: true });
      }
    } catch (err) {
      setMsg({ text: "Could not connect to secure cluster dispatcher.", isError: true });
    } finally {
      setSubmitting(false);
      fetchClientBalance();
    }
  };

  const getIndustryStyle = (indId: string) => {
    const config = INDUSTRIES.find(i => i.id === indId);
    return {
      color: config?.color || '#00f2ff',
      icon: config?.icon || '🏢'
    };
  };

  return (
    <div className="min-h-screen bg-[#050508] text-slate-300 font-mono flex flex-col p-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-violet-600/10 rounded-full blur-[140px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-600/10 rounded-full blur-[140px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30"></div>
      </div>

      <div className="max-w-7xl w-full mx-auto z-10 space-y-8 flex-1 flex flex-col">
        
        {/* Top Header */}
        <div className="flex flex-col @md:flex-row @md:items-center justify-between border-b border-slate-800 pb-6 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(124,58,237,0.3)]">
              <Cpu className="text-violet-400" size={24} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-widest font-orbitron">MIRACLE MAAS PORTAL</h1>
              <p className="text-xs text-slate-500 mt-0.5">SOVEREIGN AI WORKER CLUSTER · ZERO HUMAN INTERVENTION</p>
            </div>
          </div>
          
          {/* User & Wallet Panel */}
          <div className="flex flex-wrap items-center gap-4 bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
            <div className="flex items-center gap-2 text-xs">
              <User size={14} className="text-slate-500" />
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="bg-transparent border-b border-slate-800 text-white font-mono focus:border-violet-500 outline-none w-56 text-xs" 
                placeholder="Client Email"
              />
            </div>
            <div className="h-4 w-px bg-slate-800 hidden @sm:block"></div>
            <div className="flex items-center gap-2 text-xs">
              <Wallet size={14} className="text-violet-400" />
              <span className="text-slate-400 uppercase tracking-widest">Balance:</span>
              <span className="text-white font-extrabold font-orbitron text-sm">
                {balance !== null ? `${balance} TKT` : '...'}
              </span>
              <button 
                onClick={handleTopup} 
                className="px-2 py-0.5 bg-violet-600/20 border border-violet-500/30 rounded text-[10px] text-violet-300 font-bold hover:bg-violet-600/40 transition-all">
                + TOPUP
              </button>
            </div>
          </div>
        </div>

        {/* Messaging Box */}
        {msg.text && (
          <div className={`p-4 rounded-xl border flex items-center gap-3 animate-in slide-in-from-top duration-300 ${msg.isError ? 'bg-red-950/30 border-red-500/30 text-red-300' : 'bg-green-950/30 border-green-500/30 text-green-300'}`}>
            <span className="text-xl">{msg.isError ? '⚠️' : '✅'}</span>
            <span className="text-xs font-mono">{msg.text}</span>
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 @lg:grid-cols-3 gap-8 items-start">
          
          {/* Submission Form Section */}
          <div className="@lg:col-span-2 space-y-6">
            
            <form onSubmit={handleSubmit} className="bg-black/40 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-right from-violet-600 to-fuchsia-600"></div>
              
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h2 className="text-xs font-bold text-white tracking-widest uppercase flex items-center gap-2">
                  <Play size={14} className="text-violet-400" /> 1. Configure Build Specifications
                </h2>
                <span className="text-[10px] text-slate-500">MaaS Cost: 100 TKT</span>
              </div>

              {/* Grid of Industries */}
              <div className="space-y-3">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Select Client Industry Type</label>
                <div className="grid grid-cols-2 @sm:grid-cols-3 gap-2.5 max-h-[195px] overflow-y-auto pr-1">
                  {INDUSTRIES.map((ind) => (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => setSelectedIndustry(ind.id)}
                      className={`p-3 rounded-xl border text-left flex flex-col justify-between transition-all hover:scale-[1.01] ${selectedIndustry === ind.id ? 'border-violet-500 bg-violet-600/10 shadow-[0_0_15px_rgba(124,58,237,0.15)]' : 'border-slate-800/80 bg-slate-950/40 hover:border-slate-700'}`}>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-xl">{ind.icon}</span>
                        {selectedIndustry === ind.id && <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>}
                      </div>
                      <div className="mt-3">
                        <div className="text-[10px] font-bold text-white tracking-wide truncate">{ind.label}</div>
                        <div className="text-[8px] text-slate-500 mt-0.5 truncate">{ind.desc}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Branding Configuration */}
              <div className="space-y-3">
                <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">2. Brand Assets Injection (Optional)</label>
                <div className="grid grid-cols-1 @sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase">Brand/Company Name</span>
                    <input 
                      type="text" 
                      value={brandName} 
                      onChange={(e) => setBrandName(e.target.value)} 
                      placeholder="e.g. Cineplex Go" 
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase">Custom Logo Image URL</span>
                    <input 
                      type="text" 
                      value={brandLogo} 
                      onChange={(e) => setBrandLogo(e.target.value)} 
                      placeholder="e.g. https://domain.com/logo.png" 
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase">Corporate HQ Address</span>
                    <input 
                      type="text" 
                      value={brandAddress} 
                      onChange={(e) => setBrandAddress(e.target.value)} 
                      placeholder="e.g. 747 Sovereign Blvd, Dubai" 
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono focus:border-violet-500 outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <span className="text-[9px] text-slate-500 uppercase">Support Phone Lines</span>
                    <input 
                      type="text" 
                      value={brandPhone} 
                      onChange={(e) => setBrandPhone(e.target.value)} 
                      placeholder="e.g. +971 4 555 0200" 
                      className="w-full bg-slate-950/60 border border-slate-800 rounded-lg p-2.5 text-xs text-white font-mono focus:border-violet-500 outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Prompt Box */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">3. AGI Assembly Prompt Directive</label>
                  <span className="text-[8px] text-slate-500">Provide details about customized workflows or configurations</span>
                </div>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  rows={4}
                  placeholder="Describe your custom platform requirements in detail... (e.g. 'I want a premium Netflix-like theater showing network with ticket sales POS and online screening seats booking system')"
                  className="w-full bg-slate-950/60 border border-slate-800 rounded-xl p-3.5 text-xs text-slate-300 font-mono focus:border-violet-500 outline-none resize-none leading-relaxed"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold py-4 rounded-xl shadow-[0_0_25px_rgba(124,58,237,0.3)] hover:opacity-90 transition-all flex items-center justify-center gap-2 text-xs tracking-widest">
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    DEPLOYING ASSEMBLER PAYLOAD TO CLUSTER...
                  </>
                ) : (
                  <>
                    <Zap size={14} /> DEPLOY SOVEREIGN WORKER BRAIN
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Swarm Queue & Build History Sidebar */}
          <div className="space-y-6">
            
            {/* Cluster Health Summary */}
            <div className="bg-slate-950/40 border border-slate-950 rounded-2xl p-5 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 tracking-widest uppercase flex items-center gap-2">
                <Database size={14} /> Swarm Telemetry
              </h3>
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
                  <div className="text-[9px] text-slate-500 uppercase">Nodes Online</div>
                  <div className="text-xl font-bold text-white font-orbitron mt-1">
                    {recentJobs.length > 0 ? Array.from(new Set(recentJobs.map(j => j.assigned_to).filter(Boolean))).length : 0}
                  </div>
                </div>
                <div className="bg-slate-950/80 border border-slate-800 p-3 rounded-xl">
                  <div className="text-[9px] text-slate-500 uppercase">Jobs Running</div>
                  <div className="text-xl font-bold text-cyan-400 font-orbitron mt-1 animate-pulse">
                    {recentJobs.filter(j => j.status === 'RUNNING').length}
                  </div>
                </div>
              </div>
            </div>

            {/* Build Feed */}
            <div className="bg-black/40 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <h3 className="text-xs font-bold text-white tracking-widest uppercase flex items-center gap-2 border-b border-slate-800 pb-3">
                <History size={14} className="text-violet-400" /> Recent Builds Stream
              </h3>
              
              <div className="space-y-3 max-h-[445px] overflow-y-auto pr-1">
                {recentJobs.length === 0 ? (
                  <div className="text-center text-xs text-slate-500 py-8">No recent swarm jobs.</div>
                ) : (
                  recentJobs.map((job) => {
                    const statusColor = job.status === 'COMPLETED' ? 'text-green-400 border-green-500/20 bg-green-500/5' : 
                                        job.status === 'RUNNING' ? 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5 animate-pulse' : 
                                        job.status === 'FAILED' ? 'text-red-400 border-red-500/20 bg-red-500/5' : 
                                        'text-yellow-400 border-yellow-500/20 bg-yellow-500/5';
                    
                    let industryLabel = 'System Job';
                    let industryIcon = '⚙️';
                    let industryColor = '#64748b';

                    // Parse payload to find industry keywords
                    for (const ind of INDUSTRIES) {
                      if (job.payload && job.payload.toLowerCase().includes(ind.id)) {
                        industryLabel = ind.label;
                        industryIcon = ind.icon;
                        industryColor = ind.color;
                        break;
                      }
                    }

                    return (
                      <div 
                        key={job.id} 
                        onClick={() => router.push(`/maas/portal/${job.id}`)}
                        className="bg-slate-950/60 border border-slate-900 rounded-xl p-3.5 hover:border-slate-700 transition-all cursor-pointer group flex flex-col gap-2">
                        
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400">JOB #{job.id}</span>
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold border ${statusColor}`}>
                            {job.status}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-lg">{industryIcon}</span>
                          <div>
                            <div className="text-xs font-bold text-white group-hover:text-violet-400 transition-colors">{industryLabel}</div>
                            {job.assigned_to && (
                              <div className="text-[9px] text-slate-500 mt-0.5">Worker: {job.assigned_to}</div>
                            )}
                          </div>
                        </div>

                        {job.current_phase && job.status === 'RUNNING' && (
                          <div className="text-[8px] text-cyan-400/80 bg-cyan-950/30 border border-cyan-950/50 p-1.5 rounded mt-1 font-mono">
                            ⚡ Phase: {job.current_phase} · {job.progress_msg || 'Working...'}
                          </div>
                        )}

                        <div className="flex items-center justify-between text-[8px] text-slate-500 border-t border-slate-900/60 pt-2 mt-1">
                          <span>{job.created_at}</span>
                          <span className="flex items-center gap-0.5 text-violet-400 opacity-0 group-hover:opacity-100 transition-all font-bold">
                            View Portal <ArrowRight size={10} />
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>

        </div>

        {/* Footer */}
        <div className="border-t border-slate-800/60 pt-6 text-center text-[10px] text-slate-600">
          Miracle Sovereign MaaS Engine v3.0 · Powered by AGI Worker Swarm · Vigilant IT Solutions
        </div>

      </div>
    </div>
  );
}
