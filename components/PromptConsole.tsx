"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal, Send, Cpu, CheckCircle, AlertCircle } from "lucide-react";
import { GeneratedLayout } from "../lib/gemini";

interface PromptConsoleProps {
  onLayoutGenerated: (layout: GeneratedLayout) => void;
}

export default function PromptConsole({ onLayoutGenerated }: PromptConsoleProps) {
  const [prompt, setPrompt] = useState("");
  const [loading, setLoading] = useState(false);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "AGI Developer Node active. Ready for layout directives.",
  ]);
  const logEndRef = useRef<HTMLDivElement>(null);

  const addLog = (msg: string) => {
    setTerminalLogs((prev) => [...prev, msg]);
  };

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [terminalLogs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;

    const currentPrompt = prompt;
    setPrompt("");
    setLoading(true);
    
    addLog(`> INITIATE LAYOUT DIRECTIVE: "${currentPrompt}"`);
    addLog("[SYSTEM] Initiating AGI pipeline handshake...");
    
    try {
      // Step 1: Query API Route
      addLog("[GATEWAY] Querying Gemini model (gemini-2.5-flash)...");
      const response = await fetch("/api/build", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: currentPrompt }),
      });

      if (!response.ok) {
        throw new Error(`Pipeline returned status ${response.status}`);
      }

      const layout = (await response.json()) as GeneratedLayout;
      
      addLog("[COMPILER] Valid JSON schema output received.");
      addLog(`[COMPILER] Found ${layout.components?.length || 0} modular components.`);
      addLog("[HYDRATOR] Compiling Tailwind parameters and updating client DOM nodes...");

      // Simulate a small compile delay for visual telemetry effect
      await new Promise((resolve) => setTimeout(resolve, 800));

      onLayoutGenerated(layout);
      addLog("[SYSTEM] ZERO-RELOAD HYDRATION SUCCESSFUL. VIEWPORT UPDATED.");

    } catch (err: any) {
      console.error(err);
      addLog(`[ERROR] Pipeline exception: ${err.message || "Unknown error"}`);
    } finally {
      setLoading(false);
    }
  };

  const applyPreset = (presetText: string) => {
    setPrompt(presetText);
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden mb-8">
      {/* Background radial indicator */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-xl pointer-events-none" />
      
      <div className="flex items-center gap-2 mb-4">
        <Cpu className="w-5 h-5 text-cyan-400" />
        <h2 className="text-sm font-bold font-orbitron text-white tracking-widest uppercase">
          AGI Design Console
        </h2>
      </div>

      <p className="text-gray-400 text-xs mb-4">
        Enter natural language specifications. The pipeline queries the Gemini AGI model, forces a structured layout JSON, and feeds it into the client-side hydration engine.
      </p>

      {/* Suggestion presets */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => applyPreset("Create a futuristic cyber hero section with a glowing green metric bar showing 99.9% AGI security.")}
          className="text-[10px] bg-black/40 border border-cyan-400/20 text-cyan-300 hover:border-cyan-400/50 hover:bg-cyan-500/10 px-2.5 py-1 rounded transition-all"
        >
          Cyan Hero Preset
        </button>
        <button
          onClick={() => applyPreset("Build 3 tech feature cards highlighting Secure Vault, Core Nodes, and WebSocket presence.")}
          className="text-[10px] bg-black/40 border border-pink-500/20 text-pink-300 hover:border-pink-500/50 hover:bg-pink-500/10 px-2.5 py-1 rounded transition-all"
        >
          Pink Features Preset
        </button>
        <button
          onClick={() => applyPreset("Show a detailed metrics dashboard highlighting CPU overhead and load distribution.")}
          className="text-[10px] bg-black/40 border border-amber-500/20 text-amber-300 hover:border-amber-500/50 hover:bg-amber-500/10 px-2.5 py-1 rounded transition-all"
        >
          Amber Metrics Preset
        </button>
      </div>

      {/* Console output display */}
      <div className="bg-black/60 p-4 rounded-xl border border-white/5 font-mono text-[11px] h-36 overflow-y-auto mb-4 scrollbar-thin">
        <div className="space-y-1.5">
          {terminalLogs.map((log, index) => {
            let color = "text-gray-300";
            if (log.startsWith(">")) color = "text-cyan-400 font-bold";
            else if (log.includes("[ERROR]")) color = "text-red-400 font-semibold";
            else if (log.includes("SUCCESSFUL")) color = "text-emerald-400 font-bold";
            else if (log.includes("[SYSTEM]") || log.includes("[GATEWAY]") || log.includes("[COMPILER]") || log.includes("[HYDRATOR]")) {
              color = "text-gray-400";
            }
            
            return (
              <div key={index} className={color}>
                {log}
              </div>
            );
          })}
          {loading && (
            <div className="flex items-center gap-2 text-cyan-400 animate-pulse">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
              Compiling design nodes...
            </div>
          )}
          <div ref={logEndRef} />
        </div>
      </div>

      {/* Input Prompt Form */}
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. Build a metrics layout tracking node speeds..."
            disabled={loading}
            className="w-full bg-black/60 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-cyan-400/50 placeholder-gray-500 font-mono"
          />
        </div>
        <button
          type="submit"
          disabled={loading || !prompt.trim()}
          className="bg-cyan-500 hover:bg-cyan-400 disabled:bg-gray-800 disabled:text-gray-600 disabled:border-transparent text-black border border-cyan-400 px-5 py-3 rounded-xl flex items-center justify-center transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.2)]"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
        </button>
      </form>
    </div>
  );
}
