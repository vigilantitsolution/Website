'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Terminal, Zap, Code2, Database, ShieldCheck, ChevronRight, Cpu } from 'lucide-react';

export default function MaasPurchasePanel({ saveCrmLead }: { saveCrmLead?: Function }) {
  const router = useRouter();
  const [prompt, setPrompt] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Default base price for a full Swarm AI custom build
  const BASE_PRICE = 1500;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt || !name || !email) {
      alert("Please enter your software requirements, name, and email.");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      // 1. Log lead to CRM
      await saveCrmLead?.({
        name, email, phone, company_name: company,
        enterprise_type: "MaaS Custom Build",
        message: `MaaS Swarm Prompt: ${prompt}`,
        source: 'maas_builder',
      });
      
      // 2. Admin Testing Mode: Ping the local Colab Dispatcher directly
      // In production, this would happen inside the Stripe Webhook after successful payment
      console.log("Admin Test Mode: Pinging local dispatcher at port 9000...");
      const res = await fetch("http://localhost:9000/api/jobs/submit_architect", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          prompt: prompt,
          client_email: email,
          brand_name: company || undefined,
          brand_phone: phone || undefined
        })
      });
      
      if (!res.ok) {
        throw new Error("Failed to contact the Miracle MaaS Dispatcher. Make sure colab_dispatcher.py is running on port 9000.");
      }
      
      const data = await res.json();
      console.log("Successfully deployed payload to Swarm! Job ID:", data.job_id);
      
      // Redirect to the new private client portal
      router.push(`/maas/portal/${data.job_id}`);
      
    } catch (err: any) {
      console.error(err);
      alert(err.message || "An error occurred.");
      setIsSubmitting(false);
      return;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header Section */}
      <div className="text-center mb-12 mt-4 relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none translate-x-10 translate-y-10"></div>
        
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full text-xs font-mono tracking-widest border border-cyan-400/30 text-cyan-400 bg-cyan-400/5 shadow-[0_0_15px_rgba(0,242,255,0.15)] relative z-10">
          <Sparkles size={14} className="animate-pulse" /> MIRACLE AS A SERVICE (MaaS)
        </div>
        <h2 className="text-4xl @md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-indigo-300 mb-4 font-orbitron tracking-tight relative z-10">
          Zero Code. Infinite Scale.
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm @md:text-base leading-relaxed relative z-10">
          Describe your perfect enterprise software. Our autonomous GPU Swarm will architect, code, and deploy a production-ready system in minutes, not months.
        </p>
      </div>

      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-8 relative z-10">
        
        {/* Left Column: Input Form */}
        <div className="@lg:col-span-7 space-y-6">
          <div className="bg-black/40 border border-white/10 rounded-2xl p-1 overflow-hidden relative group">
            {/* Animated gradient border effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-indigo-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none blur-xl"></div>
            
            <div className="bg-black/80 backdrop-blur-xl border border-white/5 rounded-xl p-6 relative z-10 h-full flex flex-col">
              <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-400/20">
                  <Terminal size={16} className="text-cyan-400" />
                </div>
                <h3 className="text-lg font-bold font-orbitron text-white tracking-widest">ARCHITECTURE PROMPT</h3>
              </div>
              
              <div className="flex-1 flex flex-col">
                <label className="text-xs font-mono text-slate-500 mb-2 block uppercase tracking-wider">Describe your required software</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="E.g. 'I need a complete Hospital Management System with patient intake forms, doctor scheduling, secure medical records (HIPAA compliant), and a billing dashboard with Stripe integration...'"
                  className="w-full flex-1 min-h-[200px] bg-black/50 border border-cyan-900/50 rounded-xl p-4 text-sm text-cyan-100 placeholder-cyan-900/60 font-mono resize-none focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all"
                />
                <div className="text-right mt-2 text-[10px] font-mono text-cyan-700">
                  {prompt.length} / 5000 chars limit
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 @md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-mono text-slate-500 mb-1.5 block uppercase">Full Name *</label>
                  <input type="text" value={name} onChange={(e)=>setName(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none transition-colors" placeholder="John Doe" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-500 mb-1.5 block uppercase">Email Address *</label>
                  <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none transition-colors" placeholder="john@company.com" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-500 mb-1.5 block uppercase">Company Name</label>
                  <input type="text" value={company} onChange={(e)=>setCompany(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none transition-colors" placeholder="Acme Corp" />
                </div>
                <div>
                  <label className="text-[10px] font-mono text-slate-500 mb-1.5 block uppercase">WhatsApp / Phone</label>
                  <input type="text" value={phone} onChange={(e)=>setPhone(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg p-2.5 text-sm text-white focus:border-cyan-400/50 focus:outline-none transition-colors" placeholder="+1 555 000 000" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Checkout & Value Props */}
        <div className="@lg:col-span-5 flex flex-col gap-6">
          
          {/* Action Card */}
          <div className="bg-gradient-to-b from-slate-900 to-black border border-indigo-500/20 rounded-2xl overflow-hidden relative shadow-[0_0_40px_rgba(79,70,229,0.1)]">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500"></div>
            
            <div className="p-6 @sm:p-8">
              <h3 className="text-xs font-mono tracking-widest text-indigo-300 uppercase mb-4 flex items-center gap-2">
                <Cpu size={14} /> Swarm Computation License
              </h3>
              
              <div className="flex items-end gap-2 mb-2">
                <span className="text-4xl @md:text-5xl font-bold font-orbitron text-white">${BASE_PRICE.toLocaleString()}</span>
                <span className="text-slate-400 text-sm mb-1 pb-1">USD</span>
              </div>
              <p className="text-[10px] text-slate-500 font-mono uppercase mb-6 pb-6 border-b border-white/5">One-time GPU provisioning fee</p>
              
              <ul className="space-y-4 mb-8">
                {[
                  { icon: Code2, text: "Unlimited custom frontend & backend code generation" },
                  { icon: Database, text: "Automated PostgreSQL database schema mapping" },
                  { icon: ShieldCheck, text: "Enterprise-grade security & authentication built-in" },
                  { icon: Zap, text: "Sub-minute AI compilation and live deployment" }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <item.icon size={16} className="text-indigo-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-300">{item.text}</span>
                  </li>
                ))}
              </ul>
              
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full relative group overflow-hidden rounded-xl font-bold font-orbitron tracking-widest text-sm transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-indigo-600 group-hover:from-cyan-500 group-hover:to-indigo-500 transition-all duration-300"></div>
                
                {/* Glitch effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-20 bg-[url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAIAAAACCAYAAABytg0kAAAAGXRFWHRTb2Z0d2FyZQBBZG9iZSBJbWFnZVJlYWR5ccllPAAAABZJREFUeNpi2r9//38bIxsfEAOAAgwAoP4F/m04yD8AAAAASUVORK5CYII=')] transition-opacity"></div>
                
                <div className="relative flex items-center justify-center gap-2 py-4 px-6 text-white border border-white/10 rounded-xl bg-black/10 backdrop-blur-sm">
                  {isSubmitting ? (
                    <span className="flex items-center gap-2"><Zap className="animate-pulse" size={16}/> INITIATING...</span>
                  ) : (
                    <span className="flex items-center gap-2">TRANSMIT TO SWARM <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform"/></span>
                  )}
                </div>
              </button>
              
              <p className="text-[9px] text-slate-500 font-mono text-center mt-4">By initiating, you authorize the Miracle Dispatcher to provision GPU resources.</p>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
