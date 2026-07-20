"use client";

import React, { useEffect, useState } from "react";
import { Cpu, Activity, Globe, Shield, Terminal } from "lucide-react";

interface LogLine {
  time: string;
  module: string;
  message: string;
  level: "INFO" | "SUCCESS" | "WARN";
}

export default function SoftwareUIDemo() {
  const [cpu, setCpu] = useState(38);
  const [memory, setMemory] = useState(64.8);
  const [ping, setPing] = useState(14);
  const [logs, setLogs] = useState<LogLine[]>([]);

  // Telemetry fluctuation simulator
  useEffect(() => {
    const interval = setInterval(() => {
      setCpu((prev) => {
        const change = Math.floor(Math.random() * 11) - 5; // -5% to +5%
        return Math.min(Math.max(prev + change, 15), 85);
      });
      setPing((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2ms to +2ms
        return Math.min(Math.max(prev + change, 8), 35);
      });
      setMemory((prev) => {
        const change = parseFloat((Math.random() * 0.4 - 0.2).toFixed(1));
        return Math.min(Math.max(prev + change, 60), 75);
      });
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // System log stream generator
  useEffect(() => {
    const initialLogs: LogLine[] = [
      { time: "11:40:02", module: "SECURE_VAULT", message: "Key decryption handshake verified.", level: "SUCCESS" },
      { time: "11:40:15", module: "GATEWAY", message: "Node link to ASIA-SOUTH initialized.", level: "INFO" },
      { time: "11:40:33", module: "MIDDLEWARE", message: "Node.js route cache sync completed.", level: "INFO" },
      { time: "11:40:50", module: "AGI_ENGINE", message: "Prompt parser awaiting incoming directives.", level: "WARN" },
    ];
    setLogs(initialLogs);

    const logGenerator = setInterval(() => {
      const modules = ["MIDDLEWARE", "GATEWAY", "SECURE_VAULT", "AGI_ENGINE", "SYSTEM"];
      const messages = [
        "Port 3003 connection check completed.",
        "Buffer allocation optimized: 1.2MB freed.",
        "WebGL context refresh triggered.",
        "Gemini structural compiler idle.",
        "Ping gateway handshake verified.",
        "Client websocket heartbeat acknowledged."
      ];
      const levels: Array<LogLine["level"]> = ["INFO", "SUCCESS", "WARN"];

      const now = new Date();
      const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}:${now.getSeconds().toString().padStart(2, "0")}`;
      
      const newLog: LogLine = {
        time: timeStr,
        module: modules[Math.floor(Math.random() * modules.length)],
        message: messages[Math.floor(Math.random() * messages.length)],
        level: levels[Math.floor(Math.random() * levels.length)],
      };

      setLogs((prev) => [newLog, ...prev.slice(0, 5)]);
    }, 4500);

    return () => clearInterval(logGenerator);
  }, []);

  return (
    <div className="grid grid-cols-1 @md:grid-cols-3 gap-6 mb-8">
      {/* Metric Card 1: CPU telemetry */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-cyan-400/30 transition-all duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-cyan-500/10 transition-colors" />
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] uppercase font-orbitron tracking-widest text-cyan-400 font-semibold bg-cyan-500/10 border border-cyan-400/20 px-2 py-0.5 rounded">
            Processor Core
          </span>
          <Cpu className="w-4 h-4 text-cyan-400" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-orbitron">{cpu}%</span>
          <span className="text-[10px] text-gray-500 font-orbitron">LOAD VALUE</span>
        </div>
        <div className="h-1 w-full bg-black/40 rounded-full mt-4 overflow-hidden">
          <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${cpu}%` }} />
        </div>
      </div>

      {/* Metric Card 2: Memory Usage */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-pink-500/30 transition-all duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-pink-500/10 transition-colors" />
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] uppercase font-orbitron tracking-widest text-pink-500 font-semibold bg-pink-500/10 border border-pink-500/20 px-2 py-0.5 rounded">
            Memory Array
          </span>
          <Activity className="w-4 h-4 text-pink-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-orbitron">{memory}%</span>
          <span className="text-[10px] text-gray-500 font-orbitron">HEAP SPACE</span>
        </div>
        <div className="h-1 w-full bg-black/40 rounded-full mt-4 overflow-hidden">
          <div className="h-full bg-pink-500 transition-all duration-1000" style={{ width: `${memory}%` }} />
        </div>
      </div>

      {/* Metric Card 3: Network Gateway */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-amber-500/30 transition-all duration-300">
        <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-xl pointer-events-none group-hover:bg-amber-500/10 transition-colors" />
        <div className="flex justify-between items-center mb-4">
          <span className="text-[10px] uppercase font-orbitron tracking-widest text-amber-500 font-semibold bg-amber-500/10 border border-amber-500/20 px-2 py-0.5 rounded">
            Signal Ping
          </span>
          <Globe className="w-4 h-4 text-amber-500" />
        </div>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-extrabold text-white font-orbitron">{ping}ms</span>
          <span className="text-[10px] text-gray-500 font-orbitron">GATEWAY LINK</span>
        </div>
        <div className="h-1 w-full bg-black/40 rounded-full mt-4 overflow-hidden">
          <div className="h-full bg-amber-500 transition-all duration-1000" style={{ width: `${(ping / 35) * 100}%` }} />
        </div>
      </div>

      {/* Log Console Terminal Widget */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 @md:col-span-3">
        <div className="flex justify-between items-center mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-bold font-orbitron text-white tracking-wider">SYSTEM TELEMETRY EVENT STREAM</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] text-gray-400 font-orbitron">AGI CONNECTED</span>
          </div>
        </div>
        
        <div className="bg-black/40 p-4 rounded-xl border border-white/5 font-mono text-[11px] leading-relaxed space-y-2 max-h-[160px] overflow-y-auto">
          {logs.map((log, index) => (
            <div key={index} className="flex gap-2 items-start">
              <span className="text-gray-600">[{log.time}]</span>
              <span className="text-cyan-400 font-semibold">[{log.module}]</span>
              <span className={
                log.level === "SUCCESS" ? "text-emerald-400" :
                log.level === "WARN" ? "text-amber-400" : "text-gray-300"
              }>
                {log.message}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
