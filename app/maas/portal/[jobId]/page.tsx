'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Terminal, Cpu, Database, Network, Code, CheckCircle, Zap, ShieldAlert, Sparkles, Loader2 } from 'lucide-react';

export default function ClientPortal() {
  const params = useParams();
  const jobId = params.jobId as string;

  const [jobStatus, setJobStatus] = useState<string>("INITIALIZING...");
  const [jobPayload, setJobPayload] = useState<string>("");
  const [jobResult, setJobResult] = useState<string>("");
  const [logs, setLogs] = useState<string[]>(["ESTABLISHING SECURE CONNECTION TO MIRACLE MAAS DISPATCHER..."]);
  
  useEffect(() => {
    // Polling function to check job status every 3 seconds
    const interval = setInterval(async () => {
      try {
        const res = await fetch("http://localhost:9000/api/jobs/recent");
        if (!res.ok) return;
        const jobs = await res.json();
        
        // Find our job
        const myJob = jobs.find((j: any) => j.id.toString() === jobId);
        
        if (myJob) {
          if (jobStatus !== myJob.status) {
            setJobStatus(myJob.status);
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] STATUS UPDATE: ${myJob.status}`]);
          }
          
          if (!jobPayload && myJob.payload) {
            setJobPayload(myJob.payload);
            setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] PAYLOAD RECEIVED AND QUEUED FOR EXECUTION.`]);
          }

          if (myJob.result && !jobResult) {
            setJobResult(myJob.result);
            if (myJob.status === "COMPLETED") {
              setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] BUILD COMPLETE. ARCHITECTURE READY.`]);
              clearInterval(interval);
            }
          }
        }
      } catch (err) {
        console.error("Polling error", err);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [jobId, jobStatus, jobPayload, jobResult]);

  return (
    <div className="min-h-screen bg-[#050508] text-slate-300 font-mono flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background Cyberpunk Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
      </div>

      <div className="w-full max-w-5xl z-10 space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
              <Sparkles className="text-cyan-400" size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white tracking-widest font-orbitron">CLIENT PORTAL</h1>
              <div className="text-xs text-cyan-400 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
                LIVE UPLINK ESTABLISHED
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-slate-500 mb-1">JOB DESIGNATION</div>
            <div className="text-lg font-bold text-white tracking-widest">#{jobId.padStart(6, '0')}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 @md:grid-cols-3 gap-6">
          
          {/* Main Terminal Feed */}
          <div className="@md:col-span-2 flex flex-col gap-4">
            
            <div className="flex-1 bg-black/40 border border-slate-800 rounded-xl overflow-hidden flex flex-col shadow-[0_0_30px_rgba(0,0,0,0.5)]">
              <div className="bg-slate-900/80 p-3 border-b border-slate-800 flex items-center justify-between text-xs font-bold tracking-widest text-slate-400">
                <div className="flex items-center gap-2"><Terminal size={14} /> LIVE SWARM FEED</div>
                <div className="text-cyan-400">NODE: COLAB_WORKER</div>
              </div>
              <div className="p-4 flex-1 h-[400px] overflow-y-auto font-mono text-sm space-y-2">
                {logs.map((log, i) => (
                  <div key={i} className="text-cyan-300/80 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <span className="text-slate-600 mr-2">&gt;</span> {log}
                  </div>
                ))}
                {jobStatus === 'RUNNING' && (
                  <div className="text-cyan-400 animate-pulse flex items-center gap-2 mt-4">
                    <Loader2 size={14} className="animate-spin" /> EXECUTING PAYLOAD...
                  </div>
                )}
                {jobStatus === 'COMPLETED' && (
                  <div className="text-green-400 mt-4 flex items-center gap-2">
                    <CheckCircle size={16} /> GENERATION COMPLETE.
                  </div>
                )}
              </div>
            </div>

            {/* Generated Output Area — Worker Brain Result */}
            {jobResult && (
              <div className="bg-cyan-900/20 border border-cyan-500/30 rounded-xl p-6 animate-in zoom-in duration-500">
                {(() => {
                  try {
                    const match = jobResult.match(/---TEXT_START---\s*([\s\S]*?)\s*---TEXT_END---/);
                    const jsonString = match ? match[1].trim() : jobResult;
                    const data = JSON.parse(jsonString);
                    const pc = data.color || '#00f2ff';
                    const grade = data.test_grade || (data.status === 'SUCCESS' ? 'PASS' : 'UNKNOWN');
                    const gradeColor = grade === 'PASS' ? '#10b981' : grade === 'WARN' ? '#f59e0b' : '#ef4444';
                    const isLive = data.preview_live;

                    return (
                      <div className="space-y-5">

                        {/* Header: Icon + Brand + Grade */}
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="text-3xl mb-1">{data.icon || '🏢'}</div>
                            <div className="text-xs text-slate-500 uppercase tracking-widest">Assembled Solution</div>
                            <div className="text-xl font-bold tracking-wide mt-1" style={{color: pc}}>{data.brand || data.industry}</div>
                            <p className="text-sm text-slate-300 mt-1">{data.message}</p>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <div className="px-3 py-1 rounded-full text-xs font-bold border mb-2"
                              style={{borderColor: gradeColor, color: gradeColor, background: gradeColor + '15'}}>
                              ✓ {grade}
                            </div>
                            {data.tests_passed !== undefined && (
                              <div className="text-xs text-slate-500">{data.tests_passed}/{data.tests_total} checks</div>
                            )}
                            {data.confidence !== undefined && (
                              <div className="text-xs text-slate-500 mt-1">Confidence: {data.confidence}/10</div>
                            )}
                          </div>
                        </div>

                        {/* Zone List with names */}
                        {(data.zone_details || data.zones) && (
                          <div>
                            <div className="text-xs text-slate-500 uppercase tracking-widest mb-2">
                              Active Zones ({(data.zone_details || data.zones).length})
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {data.zone_details
                                ? data.zone_details.map((z: {id: string; name: string}) => (
                                    <span key={z.id} className="px-2 py-1 rounded text-xs font-bold border flex items-center gap-1"
                                      style={{borderColor: pc + '50', color: pc, background: pc + '12'}}>
                                      <span className="font-mono opacity-70">{z.id}</span>
                                      <span>{z.name}</span>
                                    </span>
                                  ))
                                : data.zones.map((z: string) => (
                                    <span key={z} className="px-2 py-1 rounded text-xs font-mono font-bold border"
                                      style={{borderColor: pc + '60', color: pc, background: pc + '15'}}>
                                      {z}
                                    </span>
                                  ))
                              }
                            </div>
                          </div>
                        )}

                        {/* Quality Score & Grade */}
                        {data.quality_score !== undefined && (
                          <div className="grid grid-cols-1 @sm:grid-cols-3 gap-4 bg-slate-950/60 border border-slate-800 rounded-xl p-4">
                            <div className="flex flex-col items-center justify-center p-2 border-b @sm:border-b-0 @sm:border-r border-slate-800/50 last:border-0">
                              <span className="text-[10px] text-slate-500 uppercase tracking-widest">Quality Score</span>
                              <div className="flex items-baseline gap-1 mt-1">
                                <span className="text-3xl font-extrabold text-white font-orbitron">{data.quality_score}</span>
                                <span className="text-xs text-slate-500">/100</span>
                              </div>
                            </div>
                            <div className="flex flex-col items-center justify-center p-2 border-b @sm:border-b-0 @sm:border-r border-slate-800/50 last:border-0">
                              <span className="text-[10px] text-slate-500 uppercase tracking-widest">Sovereign Grade</span>
                              <span className="text-sm font-bold mt-2 font-orbitron px-2 py-0.5 rounded border"
                                style={{
                                  borderColor: data.quality_score >= 85 ? '#a855f7' : data.quality_score >= 70 ? '#10b981' : '#f59e0b',
                                  color: data.quality_score >= 85 ? '#d8b4fe' : data.quality_score >= 70 ? '#34d399' : '#fbbf24',
                                  background: data.quality_score >= 85 ? '#a855f710' : data.quality_score >= 70 ? '#10b98110' : '#f59e0b10'
                                }}>
                                {data.quality_grade || 'UNKNOWN'}
                              </span>
                            </div>
                            <div className="flex flex-col items-center justify-center p-2 last:border-0">
                              <span className="text-[10px] text-slate-500 uppercase tracking-widest">Auto-Remediation</span>
                              <span className="text-sm font-bold text-white mt-2">
                                {data.auto_fixes_applied ?? 0} Fixes Applied
                              </span>
                            </div>
                          </div>
                        )}

                        {/* Auto-Fixes Log */}
                        {data.audit_report?.auto_fixes && data.audit_report.auto_fixes.length > 0 && (
                          <div className="bg-purple-950/20 border border-purple-500/20 rounded-xl p-4 space-y-2">
                            <div className="text-xs text-purple-400 font-bold tracking-widest uppercase flex items-center gap-1.5">
                              <Zap size={12} className="text-purple-400" /> Auto-Fixes Applied ({data.audit_report.auto_fixes.length})
                            </div>
                            <div className="space-y-1.5 max-h-36 overflow-y-auto">
                              {data.audit_report.auto_fixes.map((fix: string, idx: number) => {
                                const cleanFix = fix.replace(/^\[(AUTO-FIX|REMEDIATION)\] /, '');
                                return (
                                  <div key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                                    <span className="text-purple-500 mt-0.5">🔧</span>
                                    <span>{cleanFix}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Predicted Risks */}
                        {data.audit_report?.risks && data.audit_report.risks.length > 0 && (
                          <div className="bg-red-950/10 border border-red-500/10 rounded-xl p-4 space-y-2">
                            <div className="text-xs text-red-400 font-bold tracking-widest uppercase flex items-center gap-1.5">
                              <ShieldAlert size={12} className="text-red-400" /> Sovereign Risk Assessment ({data.audit_report.risks.length})
                            </div>
                            <div className="space-y-1.5">
                              {data.audit_report.risks.map((risk: string, idx: number) => (
                                <div key={idx} className="text-xs text-slate-400 flex items-start gap-2">
                                  <span className="text-red-500 mt-0.5">⚠️</span>
                                  <span>{risk}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Warnings */}
                        {data.warnings && data.warnings.length > 0 && (!data.audit_report?.risks || data.audit_report.risks.length === 0) && (
                          <div className="bg-amber-900/20 border border-amber-500/30 rounded-lg p-3">
                            <div className="text-xs text-amber-400 font-bold mb-1">⚠ {data.warnings.length} Warning(s)</div>
                            {data.warnings.slice(0,3).map((w: string, i: number) => (
                              <div key={i} className="text-xs text-amber-300/70">{w.replace(/\[WARN:[^\]]+\] /,'')}</div>
                            ))}
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
                          <a href={data.preview_url} target="_blank" rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center gap-1 py-4 text-white font-bold tracking-widest rounded-lg transition-all hover:scale-[1.02] hover:opacity-90"
                            style={{background: `linear-gradient(135deg, ${pc}CC, ${pc}88)`, boxShadow: `0 0 20px ${pc}40`}}>
                            <span>👁️ LIVE PREVIEW</span>
                            {isLive
                              ? <span className="text-xs font-normal opacity-80">● Port is live</span>
                              : <span className="text-xs font-normal opacity-60">Still compiling...</span>
                            }
                          </a>
                          <a href={data.download_url} target="_blank" rel="noopener noreferrer"
                            className="flex flex-col items-center justify-center gap-1 py-4 bg-slate-800 border border-slate-600 text-white font-bold tracking-widest rounded-lg hover:bg-slate-700 transition-all hover:scale-[1.02]">
                            <span>💾 DOWNLOAD ZIP</span>
                            <span className="text-xs font-normal text-slate-400">Full source code</span>
                          </a>
                        </div>

                        <p className="text-xs text-slate-600 text-center">
                          Assembled by Miracle Sovereign Worker Brain v3.0 · Vigilant IT Solutions
                        </p>
                      </div>
                    );
                  } catch(e) {
                    return (
                      <div>
                        <h3 className="text-cyan-400 font-bold mb-3 flex items-center gap-2">
                          <CheckCircle size={16} /> BUILD OUTPUT
                        </h3>
                        <div className="bg-black/60 border border-slate-700 p-4 rounded text-xs text-slate-300 whitespace-pre-wrap max-h-72 overflow-y-auto">
                          {jobResult}
                        </div>
                      </div>
                    );
                  }
                })()}
              </div>
            )}




          </div>

          {/* Right Sidebar Status */}
          <div className="flex flex-col gap-4">
            
            <div className="bg-black/40 border border-slate-800 rounded-xl p-5">
              <h3 className="text-xs font-bold text-slate-500 tracking-widest mb-4">SYSTEM STATUS</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${jobStatus === 'PENDING' || jobStatus === 'INITIALIZING...' ? 'bg-yellow-500/20 text-yellow-500 border border-yellow-500/30' : 'bg-slate-800 text-slate-500'}`}>
                    <Network size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phase 1</div>
                    <div className="text-sm font-bold text-white">Queue & Routing</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${jobStatus === 'RUNNING' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,242,255,0.3)] animate-pulse' : 'bg-slate-800 text-slate-500'}`}>
                    <Cpu size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phase 2</div>
                    <div className="text-sm font-bold text-white">GPU Execution</div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${jobStatus === 'COMPLETED' ? 'bg-green-500/20 text-green-400 border border-green-500/30 shadow-[0_0_15px_rgba(0,255,100,0.3)]' : 'bg-slate-800 text-slate-500'}`}>
                    <Code size={18} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Phase 3</div>
                    <div className="text-sm font-bold text-white">Code Finalization</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-indigo-900/20 border border-indigo-500/30 rounded-xl p-5 mt-auto">
              <h3 className="text-xs font-bold text-indigo-400 tracking-widest mb-2 flex items-center gap-2">
                <ShieldAlert size={14} /> ENCRYPTED STREAM
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                This feed is securely connected directly to your assigned GPU node. Do not close this window until generation is complete.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
