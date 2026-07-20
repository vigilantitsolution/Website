'use client';
import React from 'react';
import { ShieldAlert, Terminal, Check, X, Server, Cpu, Globe, Lock, Briefcase, Smartphone, ChevronRight, LogOut, Compass, CheckCircle2, Minus, Plus, CreditCard, Save } from 'lucide-react';
import { GeneratedLayout } from '../../lib/gemini';
import { renderComponent } from '../../lib/templateEngine';

// Auto-extracted from page.tsx — enterprise component split
export default function AboutTab(p: any) {
  const {
    layout, authSession,
  } = p;

    return (
      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-300">
        <div className="@lg:col-span-7 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="text-lg font-bold font-orbitron text-white uppercase tracking-wider mb-4">
              Vigilant IT Solution — Who We Are
            </h3>
            <div className="text-xs text-gray-300 leading-relaxed space-y-4">
              <p>
                Vigilant IT Solution is an elite software development firm built on over 21 years of specialized enterprise resource planning (ERP) expertise.
              </p>
              <p>
                Our core mission is to eradicate operational silos in complex physical industries—such as luxury hospitality resorts, multi-outlet food and beverage chains, real estate portfolios, and logistics networks.
              </p>
              <p>
                By developing single-database architectures (like **Miracle OS**), we allow corporations to run booking grids, inventory recipes, general ledgers, biometrics, and field tasks natively under one engine.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-6 border-t border-white/5 pt-6 text-center">
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <div className="text-xl font-extrabold text-cyan-400 font-orbitron">21+</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-widest font-orbitron mt-1">Years experience</div>
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <div className="text-xl font-extrabold text-pink-500 font-orbitron">24</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-widest font-orbitron mt-1">Sovereign Zones</div>
              </div>
              <div className="p-3 bg-black/40 rounded-xl border border-white/5">
                <div className="text-xl font-extrabold text-emerald-400 font-orbitron">0</div>
                <div className="text-[9px] text-gray-500 uppercase tracking-widest font-orbitron mt-1">API Fragility</div>
              </div>
            </div>
          </div>
        </div>

        <div className="@lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-white/5">
            <h3 className="text-sm font-bold font-orbitron text-white uppercase tracking-widest mb-4">
              Headquarters & Coordinates
            </h3>
            
            <div className="space-y-4 text-xs text-gray-300 font-sans">
              <div className="flex gap-3 items-start">
                <Globe className="w-5 h-5 text-cyan-400 shrink-0" />
                <div>
                  <span className="font-semibold text-white font-orbitron uppercase text-[10px] tracking-wider">Office Location</span>
                  <p className="text-gray-400 mt-0.5 leading-relaxed">
                    Office 19669 182-184 High Street North East Ham London E6 2JA
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <Smartphone className="w-5 h-5 text-pink-500 shrink-0" />
                <div>
                  <span className="font-semibold text-white font-orbitron uppercase text-[10px] tracking-wider">Support hotline</span>
                  <p className="text-gray-400 mt-0.5 font-mono">
                    +880 1711 477 509
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
                <div>
                  <span className="font-semibold text-white font-orbitron uppercase text-[10px] tracking-wider">Email channels</span>
                  <p className="text-gray-400 mt-0.5 font-mono">
                    info@vigilantitsolution.com
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Map placeholder */}
            <div className="mt-6 h-40 rounded-xl bg-black/60 border border-white/10 overflow-hidden relative flex items-center justify-center">
              <div className="absolute inset-0 bg-grid-white/[0.03] bg-[size:20px_20px]" />
              <div className="relative text-center p-4">
                <Compass className="w-8 h-8 text-cyan-400 animate-spin duration-[10s] mx-auto mb-2" />
                <span className="text-[10px] font-mono text-cyan-300 font-bold block">HQ COORDINATES UNLOCKED</span>
                <span className="text-[8px] text-gray-500 font-mono mt-0.5 block">N 51.5390° / E 0.0515° (East Ham, London)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
}
