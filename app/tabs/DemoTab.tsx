'use client';
import React from 'react';
import { Terminal, ExternalLink, Activity, DollarSign, Bed } from 'lucide-react';

export default function DemoTab() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-in fade-in duration-300 px-4 max-w-4xl mx-auto">

      {/* Logo / Icon */}
      <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mx-auto">
        <Terminal className="w-8 h-8 text-cyan-400" />
      </div>

      {/* Heading */}
      <div>
        <h1 className="text-2xl @md:text-3xl font-extrabold font-orbitron text-white mb-2">
          Miracle OS & HMS — Live Production Portals
        </h1>
        <p className="text-xs text-gray-400 max-w-md mx-auto leading-relaxed">
          Select any of the live production-grade instances. Experience working environments with centralized double-entry and synchronized inventories.
        </p>
      </div>

      {/* Deployed Systems Link Cards */}
      <div className="grid grid-cols-1 @md:grid-cols-3 gap-4 w-full">
        {/* Miracle OS PMS Link Card */}
        <a
          href="https://miracle.vigilantitsolution.com"
          target="_blank"
          rel="noopener noreferrer"
          className="relative text-left p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group hover:border-cyan-400/50 hover:shadow-[0_0_16px_rgba(6,182,212,0.15)] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-3">
              <Bed className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-sm font-orbitron font-bold text-cyan-400 tracking-wide mb-1">
              Miracle OS PMS
            </p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              The live production Hospitality Property Management System. Handles guest folios, luxury rooms, F&B orders, and resort accounting.
            </p>
          </div>
          <span className="text-[10px] font-orbitron font-bold text-cyan-300 flex items-center gap-1 mt-4">
            LAUNCH LIVE OS <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </a>

        {/* Miracle HMS Link Card */}
        <a
          href="https://hms.vigilantitsolution.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="relative text-left p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group hover:border-pink-500/50 hover:shadow-[0_0_16px_rgba(236,72,153,0.15)] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-400/20 flex items-center justify-center mb-3">
              <Activity className="w-5 h-5 text-pink-400" />
            </div>
            <p className="text-sm font-orbitron font-bold text-pink-400 tracking-wide mb-1">
              Miracle HMS Portal
            </p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              The live production Hospital Management System. Houses clinical command grids, patient folios, and active emergency overlays.
            </p>
          </div>
          <span className="text-[10px] font-orbitron font-bold text-pink-300 flex items-center gap-1 mt-4">
            LAUNCH HMS <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </a>

        {/* Miracle POS Link Card */}
        <a
          href="https://pos-app.vigilantitsolution.com/auth"
          target="_blank"
          rel="noopener noreferrer"
          className="relative text-left p-5 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md hover:-translate-y-1 hover:shadow-lg transition-all duration-300 group hover:border-cyan-500/50 hover:shadow-[0_0_16px_rgba(6,182,212,0.15)] flex flex-col justify-between"
        >
          <div>
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mb-3">
              <DollarSign className="w-5 h-5 text-cyan-400" />
            </div>
            <p className="text-sm font-orbitron font-bold text-cyan-400 tracking-wide mb-1">
              Miracle POS Terminal
            </p>
            <p className="text-[11px] text-gray-400 leading-relaxed">
              The live decentralized pharmacy, diagnostic lab, and dietary Point of Sale terminal. Tracks clinical inventory decrements.
            </p>
          </div>
          <span className="text-[10px] font-orbitron font-bold text-cyan-300 flex items-center gap-1 mt-4">
            LAUNCH POS <ExternalLink className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
          </span>
        </a>
      </div>

      {/* Sandbox credentials */}
      <div className="bg-black/40 border border-white/8 rounded-2xl p-5 max-w-xs w-full text-left mx-auto">
        <div className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-widest mb-3">
          Sandbox Access Credentials
        </div>
        <div className="space-y-2 font-mono text-xs">
          <div className="flex justify-between">
            <span className="text-gray-500">Visitor ID:</span>
            <span className="text-gray-300">Visitor</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Visitor Pass:</span>
            <span className="text-gray-300">Miracle#0</span>
          </div>
        </div>
      </div>

    </div>
  );
}
