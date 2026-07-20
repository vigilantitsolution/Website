'use client';
import React from 'react';
import { ShieldAlert, Terminal, Check, X, Server, Cpu, Globe, Lock, Briefcase, Smartphone, ChevronRight, LogOut, Compass, CheckCircle2, Minus, Plus, CreditCard, Save, Play, Download, AlertTriangle, RefreshCw, Shield } from 'lucide-react';
import { getSession, getClientProfile } from "../../lib/supabase";

// Auto-extracted from page.tsx to reduce file size (Turbopack memory fix)
export default function ClientAreaTab(p: any) {
  // All state is passed in as a single props object
  const {
    authSession, setActiveTab, clientInvoices, clientSubscription,
    adminSubscriptions, setAdminSubscriptions, adminInvoices, setAdminInvoices, adminAnalytics, setAdminAnalytics, tokenTransactions,
    adminActiveTab, setAdminActiveTab, isRegistering, setIsRegistering,
    manualInvEmail, setManualInvEmail, manualInvAmount, setManualInvAmount,
    manualInvDesc, setManualInvDesc,
    stripePub, setStripePub, stripeSecret, setStripeSecret,
    stripeWebhook, setStripeWebhook,
    crmLeads, setCrmLeads, clientCpu, clientRam, clientPing,
    clientTickets, setClientTickets, clientFeatures, setClientFeatures,
    featureRequestText, setFeatureRequestText,
    ticketSubject, setTicketSubject, ticketPriority, setTicketPriority,
    ticketDesc, setTicketDesc,
    signOut, saveSystemSetting, saveCrmLead, signInWithGoogle, handleLogout, handleTicketSubmit, handleFeatureRequest,
    // Auth form state (used when not logged in)
    terminalUser, setTerminalUser, terminalPass, setTerminalPass,
    terminalError, setTerminalError, terminalSuccess, setTerminalSuccess,
    registerName, setRegisterName, registerCompany, setRegisterCompany,
    registerPhone, setRegisterPhone,
    handleTerminalLogin, handleTerminalRegister,
    // PricePlan state
    priceType, setPriceType, cloudCycle, setCloudCycle,
    selectedZones, setSelectedZones, deviceTerminals, setDeviceTerminals,
    deviceScanners, setDeviceScanners, deviceTablets, setDeviceTablets,
    customTokens, setCustomTokens, checkoutModal, setCheckoutModal,
    checkoutName, setCheckoutName, checkoutEmail, setCheckoutEmail,
    checkoutCompany, setCheckoutCompany, checkoutPhone, setCheckoutPhone,
    checkoutEmployees, setCheckoutEmployees, checkoutAddress, setCheckoutAddress,
    calculatePrice, ZONES_DATA, isLight,
  } = p;

  // Local state for S-SDG (Sovereign Setup & Diagnostic Grid) Simulator
  const [simProduct, setSimProduct] = React.useState<string | null>(null);
  const [simStep, setSimStep] = React.useState<"scan" | "permissions" | "installing" | "complete">("scan");
  const [simProgress, setSimProgress] = React.useState(0);
  const [simLogs, setSimLogs] = React.useState<string[]>([]);
  const [simAuthGiven, setSimAuthGiven] = React.useState(false);
  const [simDiagnostics, setSimDiagnostics] = React.useState({
    os: "Windows 11 Enterprise x64",
    python: "NOT FOUND (Requires 3.11+)",
    nodejs: "NOT FOUND (Requires 18.0+)",
    postgresql: "NOT FOUND (Requires 14.0+)",
    ports: "AVAILABLE (Port 3077 & 8077 free)",
    sqlite: "OK (Localized encryption enabled)",
  });

  // Start the setup simulator
  const handleLaunchSimulator = (productName: string) => {
    setSimProduct(productName);
    setSimStep("scan");
    setSimProgress(0);
    setSimAuthGiven(false);
    setSimLogs([
      `[AGI-SHELL] Initializing setup wizard for ${productName}...`,
      `[AGI-SHELL] Probing client system environment profile...`
    ]);

    // Animate scanning phase
    let scanPct = 0;
    const interval = setInterval(() => {
      scanPct += 20;
      setSimProgress(scanPct);
      if (scanPct === 20) {
        setSimLogs(prev => [...prev, `[DIAGNOSTIC] Checking OS: Windows 11 Enterprise (64-bit) detected.`]);
      } else if (scanPct === 40) {
        setSimLogs(prev => [...prev, `[DIAGNOSTIC] Probing Python: Not found in system PATH.`]);
      } else if (scanPct === 60) {
        setSimLogs(prev => [...prev, `[DIAGNOSTIC] Probing Node.js: Not found in system PATH.`]);
      } else if (scanPct === 80) {
        setSimLogs(prev => [...prev, `[DIAGNOSTIC] Checking ports: Port 3077 (UI) and Port 8077 (FastAPI) are free.`]);
      } else if (scanPct === 100) {
        setSimLogs(prev => [...prev, `[DIAGNOSTIC] Scan complete. Dependency report ready.`]);
        clearInterval(interval);
        setSimStep("permissions");
      }
    }, 200);
  };

  // Run automated installation phase
  const handleStartInstallation = () => {
    setSimStep("installing");
    setSimProgress(0);
    setSimLogs(prev => [
      ...prev,
      `[INSTALL] User authorization granted. Beginning deployment...`,
      `[INSTALL] Creating localized sandboxed directory C:\\Vigilant\\Miracle_${simProduct === "Miracle POS" ? "POS" : "HMS"}...`
    ]);

    let installPct = 0;
    const interval = setInterval(() => {
      installPct += 10;
      setSimProgress(installPct);
      
      const logSteps: Record<number, string> = {
        10: `[DOWNLOAD] Fetching authentic Python 3.11.9 runtime binaries... (28MB)`,
        20: `[CONFIG] Extracting isolated Python environment to C:\\Vigilant\\Miracle_${simProduct === "Miracle POS" ? "POS" : "HMS"}\\python\\`,
        30: `[DOWNLOAD] Fetching Node.js v20 runtime binaries... (31MB)`,
        40: `[CONFIG] Extracting isolated Node.js environment to C:\\Vigilant\\Miracle_${simProduct === "Miracle POS" ? "POS" : "HMS"}\\node\\`,
        50: `[DATABASE] Seeding SQLite database local file: local_ledger.db...`,
        70: `[SECURITY] Injecting Miracle OS Copyright Protection certificate signed by Vigilant CA...`,
        80: `[REGISTER] Registering machine HWID fingerprint with Vigilant deployment server...`,
        100: `[SUCCESS] ${simProduct} setup finished! Local server listening at http://localhost:${simProduct === "Miracle POS" ? "3000" : "3001"}`
      };

      if (logSteps[installPct]) {
        setSimLogs(prev => [...prev, logSteps[installPct]]);
      }

      if (installPct === 100) {
        clearInterval(interval);
        setSimStep("complete");
      }
    }, 250);
  };

  const handleExportDiagnostics = () => {
    if (setTicketSubject && setTicketDesc) {
      setTicketSubject(`Deployment Triage - ${simProduct}`);
      setTicketDesc(
        `PRODUCT: ${simProduct}\n` +
        `OS: Windows 11 Enterprise x64\n` +
        `DIAGNOSTIC SNAPSHOT:\n` +
        `- Python: Missing\n` +
        `- Node.js: Missing\n` +
        `- SQLite Local DB: OK\n` +
        `- Installation Status: FAILED (Awaiting manual path configuration)\n\n` +
        `Vigilant Engineering Action Request: Please verify the local PATH variables for our customized Node.js and Python engines.`
      );
      alert("✅ Diagnostic snapshot exported to Support Ticket Form below! Scroll down to complete dispatch.");
    }
  };

    // VISITOR auto-login (Google OAuth) does NOT grant access to Client Area
    // Only CLIENT and ADMIN roles can see the dashboard
    const isAuthenticated = authSession && authSession.isLoggedIn && authSession.role !== "VISITOR";

    if (!isAuthenticated) {
      return (
        <div className="max-w-xl mx-auto animate-in fade-in duration-300 pb-8">

          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-cyan-400" />
            </div>
            <h2 className="text-2xl font-extrabold font-orbitron text-white">Client Command Center</h2>
            <p className="text-xs text-gray-400 mt-2 max-w-sm mx-auto leading-relaxed">Sign in or register a free account to access your private portal — invoices, support tickets, system monitoring and more.</p>
          </div>

          {/* Alerts */}
          {terminalError && (
            <div className="flex items-center gap-3 bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-mono px-4 py-3 rounded-xl mb-4">
              <ShieldAlert className="w-4 h-4 shrink-0 text-rose-400" />
              <span className="flex-1">{terminalError}</span>
              <button type="button" onClick={() => setTerminalError?.("") } className="text-rose-500 hover:text-rose-300 cursor-pointer shrink-0"><X className="w-3.5 h-3.5" /></button>
            </div>
          )}
          {terminalSuccess && (
            <div className="flex items-center gap-3 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs font-mono px-4 py-3 rounded-xl mb-4 animate-pulse">
              <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" /><span>SESSION VERIFIED — LOADING CLIENT AREA...</span>
            </div>
          )}

          {/* Google Sign-In */}
          <button
            type="button"
            onClick={async () => {
              setTerminalError?.("");
              const res = await (signInWithGoogle as any)?.();
              if (res?.error) {
                setTerminalError?.(res.error);
              }
            }}
            className={`w-full flex items-center justify-center gap-3 bg-white hover:bg-gray-100 font-bold text-sm py-3.5 rounded-2xl transition-all shadow-lg cursor-pointer mb-4 border ${isLight ? 'border-gray-300' : 'border-transparent'}`}
            style={{ color: '#111827' }}
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-[10px] font-orbitron text-gray-500 uppercase tracking-widest">or use email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Tab Switch */}
          <div className="flex rounded-xl border border-white/10 overflow-hidden mb-5">
            <button type="button" onClick={() => { setIsRegistering?.(false); setTerminalError?.(""); }}
              className={"flex-1 py-2.5 text-[10px] font-orbitron font-bold transition-all cursor-pointer " + (!isRegistering ? "bg-cyan-500/15 text-cyan-300 border-r border-cyan-400/20" : "text-gray-500 hover:text-gray-300 border-r border-white/10")}>
              🔑 SIGN IN
            </button>
            <button type="button" onClick={() => { setIsRegistering?.(true); setTerminalError?.(""); }}
              className={"flex-1 py-2.5 text-[10px] font-orbitron font-bold transition-all cursor-pointer " + (isRegistering ? "bg-pink-500/15 text-pink-300" : "text-gray-500 hover:text-gray-300")}>
              ✦ CREATE ACCOUNT
            </button>
          </div>

          {/* LOGIN FORM */}
          {!isRegistering ? (
            <div className="glass-panel rounded-2xl border border-cyan-400/15 overflow-hidden">
              <div className="bg-gradient-to-r from-cyan-950/50 to-black/50 border-b border-cyan-400/10 px-5 py-3 flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-bold font-orbitron text-white">Client Sign In</span>
                <span className="ml-auto w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              </div>
              <div className="p-6 space-y-4">
                <form onSubmit={handleTerminalLogin} className="space-y-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                    <input type="email" required value={terminalUser} onChange={e => setTerminalUser?.(e.target.value)}
                      placeholder="you@yourcompany.com" autoComplete="email"
                      className="w-full bg-black/70 border border-white/10 hover:border-cyan-400/30 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Password</label>
                    <input type="password" required value={terminalPass} onChange={e => setTerminalPass?.(e.target.value)}
                      placeholder="••••••••" autoComplete="current-password"
                      className="w-full bg-black/70 border border-white/10 hover:border-cyan-400/30 focus:border-cyan-400/60 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                  </div>
                  <button type="submit" disabled={!!terminalSuccess}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 disabled:opacity-50 text-black font-orbitron font-bold text-sm py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(6,182,212,0.2)] cursor-pointer">
                    <Lock className="w-4 h-4" /> SIGN IN TO CLIENT AREA
                  </button>
                </form>
                <details className="mt-1">
                  <summary className="text-[9px] text-gray-600 font-mono cursor-pointer hover:text-gray-400 transition-colors">Admin access credentials</summary>
                  <div className="mt-2 bg-black/40 border border-white/5 rounded-xl p-3 text-[9px] font-mono text-gray-500 space-y-0.5">
                    <div>Email: <span className="text-gray-400">admin@vigilantitsolution.com</span></div>
                    <div>Pass: <span className="text-gray-400">Admin@2026!Vigilant</span></div>
                  </div>
                </details>
              </div>
            </div>

          ) : (
            /* REGISTER FORM */
            <div className="glass-panel rounded-2xl border border-pink-500/15 overflow-hidden">
              <div className="bg-gradient-to-r from-pink-950/50 to-black/50 border-b border-pink-500/10 px-5 py-3 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-pink-400" />
                <span className="text-xs font-bold font-orbitron text-white">Create Free Account</span>
                <span className="ml-auto text-[8px] font-orbitron text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">50 FREE TOKENS</span>
              </div>
              <div className="p-6">
                <form onSubmit={handleTerminalRegister} className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Full Name *</label>
                      <input type="text" required value={registerName} onChange={e => setRegisterName?.(e.target.value)} placeholder="John Smith"
                        className="w-full bg-black/70 border border-white/10 hover:border-pink-500/30 focus:border-pink-500/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Company / Business *</label>
                      <input type="text" required value={registerCompany} onChange={e => setRegisterCompany?.(e.target.value)} placeholder="Mantala Resort Ltd."
                        className="w-full bg-black/70 border border-white/10 hover:border-pink-500/30 focus:border-pink-500/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Phone / WhatsApp *</label>
                    <input type="tel" required value={registerPhone} onChange={e => setRegisterPhone?.(e.target.value)} placeholder="+880 1711 477 509"
                      className="w-full bg-black/70 border border-white/10 hover:border-pink-500/30 focus:border-pink-500/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Business Email Address *</label>
                    <input type="email" required value={terminalUser} onChange={e => setTerminalUser?.(e.target.value)} placeholder="admin@yourcompany.com" autoComplete="email"
                      className="w-full bg-black/70 border border-white/10 hover:border-pink-500/30 focus:border-pink-500/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Password * (min 6 characters)</label>
                    <input type="password" required value={terminalPass} onChange={e => setTerminalPass?.(e.target.value)} placeholder="Create a strong password" autoComplete="new-password"
                      className="w-full bg-black/70 border border-white/10 hover:border-pink-500/30 focus:border-pink-500/60 rounded-xl px-3 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none transition-all font-mono" />
                  </div>
                  <div className="bg-emerald-950/20 border border-emerald-500/15 rounded-xl p-3 grid grid-cols-2 gap-1.5">
                    {["50 free AGI tokens","Client Command Center","Support ticket system","Invoice & subscription view","Feature request portal","Real-time system metrics"].map((item: any) => (
                      <div key={item} className="flex items-center gap-1.5 text-[9px] text-emerald-300">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />{item}
                      </div>
                    ))}
                  </div>
                  <button type="submit" disabled={!!terminalSuccess}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-pink-500 hover:from-pink-500 hover:to-pink-400 disabled:opacity-50 text-white font-orbitron font-bold text-sm py-3.5 rounded-xl transition-all shadow-[0_0_20px_rgba(236,72,153,0.2)] cursor-pointer">
                    <Briefcase className="w-4 h-4" /> CREATE FREE ACCOUNT
                  </button>
                  <p className="text-[8px] text-gray-600 text-center font-mono">By registering you agree to our terms of service. Admin activates your plan after purchase confirmation.</p>
                </form>
              </div>
            </div>
          )}
        </div>
      );
    }

    const clientTokensVal = authSession.tokens || 0;
    const hasLicense = !!authSession.licenseKey;

    return (
      <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 items-start animate-in fade-in duration-300">
        
        {/* Top Header HUD Bar */}
        <div className="@lg:col-span-12 glass-panel p-5 rounded-2xl border border-white/5 flex flex-col @md:flex-row gap-4 justify-between items-start @md:items-center">
          <div className="flex items-center gap-3">
            <div className="h-3 w-3 rounded-full bg-emerald-400 animate-pulse" />
            <div>
              <div className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-widest">Active Client Session</div>
              <h3 className="text-sm font-bold font-orbitron text-white uppercase">{authSession.username}</h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
            <div className="bg-black/50 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
              <span className="text-gray-500">ROLE:</span>
              <span className={authSession.role === "ADMIN" ? "text-pink-400 font-bold" : authSession.role === "CLIENT" ? "text-emerald-400 font-bold" : "text-cyan-400"}>
                {authSession.role}
              </span>
            </div>

            {authSession.email && (
              <div className="bg-black/50 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <span className="text-gray-500">EMAIL:</span>
                <span className="text-white font-bold">{authSession.email}</span>
              </div>
            )}

            {hasLicense && (
              <div className="bg-black/50 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
                <span className="text-gray-500">LICENSE:</span>
                <span className="text-white font-bold">{authSession.licenseKey}</span>
              </div>
            )}

            <button
              onClick={handleLogout}
              className="bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors font-orbitron font-bold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>SIGN OUT</span>
            </button>
          </div>
        </div>

        {/* ─── ADMIN DASHBOARD HUB ─── */}
        {authSession.role === "ADMIN" && (
          <div className="@lg:col-span-12 space-y-6">
            {/* Analytics HUD Cards */}
            <div className="grid grid-cols-1 @md:grid-cols-4 gap-4">
              <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center text-[10px] font-orbitron text-pink-400 mb-2">
                  <span>MONTHLY RECURRING REV (MRR)</span>
                  <CreditCard className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-white font-orbitron">
                    ${adminAnalytics.mrr.toLocaleString()}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">USD</span>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center text-[10px] font-orbitron text-cyan-400 mb-2">
                  <span>ANNUAL RUN RATE (ARR)</span>
                  <Globe className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-white font-orbitron">
                    ${adminAnalytics.arr.toLocaleString()}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">USD</span>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center text-[10px] font-orbitron text-emerald-400 mb-2">
                  <span>ACTIVE CLIENT NODES</span>
                  <Server className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-white font-orbitron">
                    {adminAnalytics.activeUsers}
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">PROVISIONED</span>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                <div className="flex justify-between items-center text-[10px] font-orbitron text-amber-500 mb-2">
                  <span>SYSTEM CHURN RATE</span>
                  <ShieldAlert className="w-3.5 h-3.5" />
                </div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-extrabold text-white font-orbitron">
                    {adminAnalytics.churnRate.toFixed(1)}%
                  </span>
                  <span className="text-[8px] text-gray-500 font-mono">CANCELLATIONS</span>
                </div>
              </div>
            </div>

            {/* Admin Tabs */}
            <div className="flex border-b border-white/10 gap-2">
              <button
                onClick={() => setAdminActiveTab("crm")}
                className={`px-4 py-2 text-[10px] font-orbitron font-bold transition-all border-b-2 ${
                  adminActiveTab === "crm" ? "border-pink-500 text-pink-400" : "border-transparent text-gray-400 hover:text-white"
                } cursor-pointer`}
              >
                CRM LEADS LEDGER
              </button>
              <button
                onClick={() => setAdminActiveTab("subscriptions")}
                className={`px-4 py-2 text-[10px] font-orbitron font-bold transition-all border-b-2 ${
                  adminActiveTab === "subscriptions" ? "border-emerald-500 text-emerald-400" : "border-transparent text-gray-400 hover:text-white"
                } cursor-pointer`}
              >
                CLIENT SUBSCRIPTIONS
              </button>
              <button
                onClick={() => setAdminActiveTab("invoices")}
                className={`px-4 py-2 text-[10px] font-orbitron font-bold transition-all border-b-2 ${
                  adminActiveTab === "invoices" ? "border-cyan-500 text-cyan-400" : "border-transparent text-gray-400 hover:text-white"
                } cursor-pointer`}
              >
                INVOICES & BILLING
              </button>
              <button
                onClick={() => setAdminActiveTab("stripe")}
                className={`px-4 py-2 text-[10px] font-orbitron font-bold transition-all border-b-2 ${
                  adminActiveTab === "stripe" ? "border-amber-500 text-amber-400" : "border-transparent text-gray-400 hover:text-white"
                } cursor-pointer`}
              >
                STRIPE SETTINGS
              </button>
            </div>

            {/* Admin Tab Content Panels */}
            {adminActiveTab === "crm" && (
              <div className="glass-panel p-6 rounded-2xl border border-pink-400/20 shadow-[0_0_30px_rgba(236,72,153,0.05)] animate-in fade-in duration-250">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-pink-400 animate-ping" />
                    <h4 className="text-xs font-orbitron font-bold text-pink-400 uppercase tracking-widest">SOVEREIGN CRM — Purchase Lead Ledger</h4>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500">{crmLeads.length} TOTAL RECORDS</span>
                </div>
                {crmLeads.length === 0 ? (
                  <div className="text-center py-8 text-gray-600 font-mono text-xs">No purchase queries received yet.</div>
                ) : (
                  <div>
                    {/* Desktop View */}
                    <div className="hidden @md:block overflow-x-auto">
                      <table className="w-full text-[10px] font-mono border-collapse">
                        <thead>
                          <tr className="border-b border-white/10">
                            {["ID","Date","Name","Company","Phone","Address","Plan","Price","Status","Action"].map((h: any) => (
                              <th key={h} className="text-[8px] font-orbitron text-gray-500 uppercase tracking-widest px-2 py-2 text-left whitespace-nowrap">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {crmLeads.map((r: any, i: number) => (
                            <tr key={r.id} className={`border-b border-white/5 transition-colors hover:bg-white/[0.02] ${i === 0 ? 'bg-pink-500/5' : ''}`}>
                              <td className="px-2 py-2 text-pink-400 font-bold whitespace-nowrap">{r.id.substring(0, 8)}</td>
                              <td className="px-2 py-2 text-gray-400 whitespace-nowrap">{r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : r.date}</td>
                              <td className="px-2 py-2 text-white whitespace-nowrap">{r.name}</td>
                              <td className="px-2 py-2 text-cyan-300 whitespace-nowrap">{r.company}</td>
                              <td className="px-2 py-2 text-gray-300 whitespace-nowrap">{r.phone}</td>
                              <td className="px-2 py-2 text-gray-400 max-w-[120px] truncate">{r.address}</td>
                              <td className="px-2 py-2 text-amber-300 whitespace-nowrap">{r.plan}</td>
                              <td className="px-2 py-2 text-emerald-400 font-bold whitespace-nowrap">${Number(r.price).toLocaleString()}</td>
                              <td className="px-2 py-2">
                                <select
                                  value={r.status}
                                  onChange={async (e) => {
                                    const newStatus = e.target.value;
                                    try {
                                      const res = await fetch("/api/admin", {
                                        method: "POST",
                                        headers: { "Content-Type": "application/json" },
                                        body: JSON.stringify({ action: "update_lead", leadId: r.id, leadStatus: newStatus }),
                                      });
                                      if (res.ok) {
                                        const adminRes = await fetch("/api/admin");
                                        if (adminRes.ok) {
                                          const data = await adminRes.json();
                                          setAdminSubscriptions(data.subscriptions || []);
                                          setAdminInvoices(data.invoices || []);
                                          setCrmLeads(data.leads || []);
                                          setAdminAnalytics(data.analytics || { mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
                                        }
                                      }
                                    } catch (err) {
                                      console.error("Lead status update failed:", err);
                                    }
                                  }}
                                  className="bg-black/60 border border-white/10 rounded px-2 py-1 text-[9px] font-orbitron text-pink-400 focus:outline-none"
                                >
                                  <option value="New Lead">New Lead</option>
                                  <option value="Contacted">Contacted</option>
                                  <option value="Won">Won</option>
                                  <option value="Lost">Lost</option>
                                  <option value="Converted">Converted</option>
                                </select>
                              </td>
                              <td className="px-2 py-2">
                                <button
                                  onClick={() => {
                                    const cleaned = r.phone.replace(/[^0-9+]/g, "");
                                    const msg = encodeURIComponent(`Hi ${r.name}, this is Vigilant IT Solution Ltd. We received your query for Miracle OS ${r.plan}. Let's discuss your node configuration.`);
                                    window.open(`https://wa.me/${cleaned}?text=${msg}`, "_blank");
                                  }}
                                  className="bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded text-[8px] font-orbitron font-bold transition-all cursor-pointer"
                                >
                                  WHATSAPP
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Card HUD View */}
                    <div className="block @md:hidden space-y-3">
                      {crmLeads.map((r: any) => (
                        <div key={r.id} className="bg-black/40 border border-white/5 p-4 rounded-xl space-y-3">
                          <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <span className="text-[10px] text-pink-400 font-bold font-mono">#{r.id.substring(0, 8)}</span>
                            <span className="text-[8px] font-mono text-gray-500">
                              {r.created_at ? new Date(r.created_at).toISOString().split('T')[0] : r.date}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-[10px]">
                            <div>
                              <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Client</span>
                              <span className="text-white font-sans">{r.name}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Company</span>
                              <span className="text-cyan-300 font-sans block truncate">{r.company}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Plan</span>
                              <span className="text-amber-300 font-sans font-bold">{r.plan}</span>
                            </div>
                            <div>
                              <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Price</span>
                              <span className="text-emerald-400 font-bold font-mono">${Number(r.price).toLocaleString()}</span>
                            </div>
                            <div className="col-span-2">
                              <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Phone</span>
                              <span className="text-gray-300 font-mono">{r.phone}</span>
                            </div>
                            {r.address && (
                              <div className="col-span-2">
                                <span className="text-gray-500 block text-[7px] font-orbitron uppercase tracking-wider">Address</span>
                                <span className="text-gray-400 font-sans text-[9px] block truncate" title={r.address}>{r.address}</span>
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col @sm:flex-row @sm:items-center justify-between gap-2 pt-2 border-t border-white/5">
                            <div className="flex items-center gap-1.5">
                              <span className="text-gray-500 text-[7px] font-orbitron uppercase tracking-wider">Status:</span>
                              <select
                                value={r.status}
                                onChange={async (e) => {
                                  const newStatus = e.target.value;
                                  try {
                                    const res = await fetch("/api/admin", {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ action: "update_lead", leadId: r.id, leadStatus: newStatus }),
                                    });
                                    if (res.ok) {
                                      const adminRes = await fetch("/api/admin");
                                      if (adminRes.ok) {
                                        const data = await adminRes.json();
                                        setAdminSubscriptions(data.subscriptions || []);
                                        setAdminInvoices(data.invoices || []);
                                        setCrmLeads(data.leads || []);
                                        setAdminAnalytics(data.analytics || { mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
                                      }
                                    }
                                  } catch (err) {
                                    console.error("Lead status update failed:", err);
                                  }
                                }}
                                className="bg-black/60 border border-white/10 rounded px-2 py-1 text-[9px] font-orbitron text-pink-400 focus:outline-none"
                              >
                                <option value="New Lead">New Lead</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Won">Won</option>
                                <option value="Lost">Lost</option>
                                <option value="Converted">Converted</option>
                              </select>
                            </div>

                            <button
                              onClick={() => {
                                const cleaned = r.phone.replace(/[^0-9+]/g, "");
                                const msg = encodeURIComponent(`Hi ${r.name}, this is Vigilant IT Solution Ltd. We received your query for Miracle OS ${r.plan}. Let's discuss your node configuration.`);
                                window.open(`https://wa.me/${cleaned}?text=${msg}`, "_blank");
                              }}
                              className="bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/20 px-2.5 py-1.5 rounded text-[9px] font-orbitron font-bold transition-all cursor-pointer text-center"
                            >
                              CONTACT WHATSAPP
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {adminActiveTab === "subscriptions" && (
              <div className="glass-panel p-6 rounded-2xl border border-emerald-400/20 shadow-[0_0_30px_rgba(16,185,129,0.05)] animate-in fade-in duration-250">
                <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                  <div className="flex items-center gap-2">
                    <Server className="w-4 h-4 text-emerald-400 animate-pulse" />
                    <h4 className="text-xs font-orbitron font-bold text-emerald-400 uppercase tracking-widest">Client Subscription Manager</h4>
                  </div>
                  <span className="text-[9px] font-mono text-gray-500">{adminSubscriptions.length} TOTAL NODES</span>
                </div>
                {adminSubscriptions.length === 0 ? (
                  <div className="text-center py-8 text-gray-600 font-mono text-xs">No active subscriptions configured.</div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-[10px] font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-white/10">
                          {["Client","Company","Email","Plan","Zones","Cycle","Price","Status","Next Bill","Action"].map((h: any) => (
                            <th key={h} className="text-[8px] font-orbitron text-gray-500 uppercase tracking-widest px-2 py-2 text-left whitespace-nowrap">{h}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {adminSubscriptions.map((sub: any) => (
                          <tr key={sub.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                            <td className="px-2 py-2 text-white font-bold whitespace-nowrap">{sub.clients?.name || "Unknown"}</td>
                            <td className="px-2 py-2 text-cyan-300 whitespace-nowrap">{sub.clients?.company || "Unknown"}</td>
                            <td className="px-2 py-2 text-gray-400">{sub.clients?.email || "N/A"}</td>
                            <td className="px-2 py-2 text-amber-300 whitespace-nowrap">{sub.plan}</td>
                            <td className="px-2 py-2 text-center text-gray-300">{sub.zones}</td>
                            <td className="px-2 py-2 text-gray-300">{sub.billing_cycle}</td>
                            <td className="px-2 py-2 text-emerald-400 font-bold whitespace-nowrap">${Number(sub.price).toLocaleString()}</td>
                            <td className="px-2 py-2">
                              <span className={`px-2 py-0.5 rounded-full text-[8px] font-orbitron ${
                                sub.status === "active"
                                  ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                  : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                              }`}>
                                {sub.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-2 py-2 text-gray-400 whitespace-nowrap">{sub.next_billing || "Perpetual"}</td>
                            <td className="px-2 py-2">
                              <button
                                onClick={async () => {
                                  const newStatus = sub.status === "active" ? "cancelled" : "active";
                                  try {
                                    const res = await fetch("/api/admin", {
                                      method: "POST",
                                      headers: { "Content-Type": "application/json" },
                                      body: JSON.stringify({ action: "toggle_subscription", subscriptionId: sub.id, status: newStatus }),
                                    });
                                    if (res.ok) {
                                      const adminRes = await fetch("/api/admin");
                                      if (adminRes.ok) {
                                        const data = await adminRes.json();
                                        setAdminSubscriptions(data.subscriptions || []);
                                        setAdminInvoices(data.invoices || []);
                                        setCrmLeads(data.leads || []);
                                        setAdminAnalytics(data.analytics || { mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
                                      }
                                    }
                                  } catch (err) {
                                    console.error("Subscription toggle error:", err);
                                  }
                                }}
                                className={`px-2.5 py-1 rounded text-[8px] font-orbitron font-bold transition-all border cursor-pointer ${
                                  sub.status === "active"
                                    ? "bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border-rose-500/20"
                                    : "bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border-emerald-500/20"
                                }`}
                              >
                                {sub.status === "active" ? "SUSPEND" : "REACTIVATE"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {adminActiveTab === "invoices" && (
              <div className="grid grid-cols-1 @lg:grid-cols-12 gap-6 animate-in fade-in duration-250">
                {/* Invoice Table */}
                <div className="@lg:col-span-8 glass-panel p-6 rounded-2xl border border-cyan-400/20 shadow-[0_0_30px_rgba(6,182,212,0.05)]">
                  <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
                    <div className="flex items-center gap-2">
                      <CreditCard className="w-4 h-4 text-cyan-400 animate-pulse" />
                      <h4 className="text-xs font-orbitron font-bold text-cyan-400 uppercase tracking-widest">Invoice Ledger</h4>
                    </div>
                    <span className="text-[9px] font-mono text-gray-500">{adminInvoices.length} TOTAL INVOICES</span>
                  </div>
                  {adminInvoices.length === 0 ? (
                    <div className="text-center py-8 text-gray-600 font-mono text-xs">No invoices generated yet.</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-[10px] font-mono border-collapse">
                        <thead>
                          <tr className="border-b border-white/10">
                            {["ID","Client","Company","Amount","Status","Description","Date","Action"].map((h: any) => (
                              <th key={h} className="text-[8px] font-orbitron text-gray-500 uppercase tracking-widest px-2 py-2 text-left whitespace-nowrap">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {adminInvoices.map((inv: any) => (
                            <tr key={inv.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                              <td className="px-2 py-2 text-cyan-400 font-bold whitespace-nowrap">{inv.id.substring(0, 8).toUpperCase()}</td>
                              <td className="px-2 py-2 text-white whitespace-nowrap">{inv.clients?.name || "Unknown"}</td>
                              <td className="px-2 py-2 text-cyan-300 whitespace-nowrap">{inv.clients?.company || "Unknown"}</td>
                              <td className="px-2 py-2 text-emerald-400 font-bold whitespace-nowrap">${Number(inv.amount).toLocaleString()}</td>
                              <td className="px-2 py-2">
                                <span className={`px-2 py-0.5 rounded-full text-[8px] font-orbitron ${
                                  inv.status === "paid"
                                    ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                    : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                                }`}>
                                  {inv.status.toUpperCase()}
                                </span>
                              </td>
                              <td className="px-2 py-2 text-gray-300 max-w-[150px] truncate">{inv.description}</td>
                              <td className="px-2 py-2 text-gray-400 whitespace-nowrap">{new Date(inv.created_at).toISOString().split('T')[0]}</td>
                              <td className="px-2 py-2">
                                <button
                                  onClick={() => window.open(`/api/invoices/download?invoiceId=${inv.id}`, "_blank")}
                                  className="bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-400/20 px-2 py-1 rounded text-[8px] font-orbitron font-bold transition-all cursor-pointer flex items-center gap-1"
                                >
                                  <span>PDF</span>
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Manual Invoice Form */}
                <div className="@lg:col-span-4 glass-panel p-6 rounded-2xl border border-white/5">
                  <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                    Generate Manual Invoice
                  </h4>
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      if (!manualInvEmail || !manualInvAmount) {
                        alert("Email and Amount are required.");
                        return;
                      }
                      try {
                        const res = await fetch("/api/admin", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            action: "manual_invoice",
                            invoice: {
                              clientEmail: manualInvEmail,
                              amount: manualInvAmount,
                              description: manualInvDesc || "Custom Miracle OS invoice"
                            }
                          }),
                        });
                        const data = await res.json();
                        if (res.ok && data.success) {
                          alert("✅ Invoice generated and dispatched to client email!");
                          setManualInvEmail("");
                          setManualInvAmount("");
                          setManualInvDesc("");
                          const adminRes = await fetch("/api/admin");
                          if (adminRes.ok) {
                            const data = await adminRes.json();
                            setAdminSubscriptions(data.subscriptions || []);
                            setAdminInvoices(data.invoices || []);
                            setCrmLeads(data.leads || []);
                            setAdminAnalytics(data.analytics || { mrr: 0, arr: 0, churnRate: 0, activeUsers: 0 });
                          }
                        } else {
                          alert(`⚠️ Generation Failed: ${data.error}`);
                        }
                      } catch (err: any) {
                        alert(`Error creating invoice: ${err.message}`);
                      }
                    }}
                    className="space-y-4"
                  >
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Client Email Address</label>
                      <input
                        type="email"
                        required
                        value={manualInvEmail}
                        onChange={(e) => setManualInvEmail(e.target.value)}
                        placeholder="client@company.com"
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Invoice Amount (USD)</label>
                      <input
                        type="number"
                        min="1"
                        required
                        value={manualInvAmount}
                        onChange={(e) => setManualInvAmount(e.target.value)}
                        placeholder="e.g. 1500"
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Description of Billing</label>
                      <textarea
                        rows={3}
                        value={manualInvDesc}
                        onChange={(e) => setManualInvDesc(e.target.value)}
                        placeholder="Custom node setup, consulting hours, server migration..."
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-sans resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-xs py-2.5 rounded-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>DISPATCH INVOICE PDF</span>
                    </button>
                  </form>
                </div>
              </div>
            )}

            {adminActiveTab === "stripe" && (
              <div className="glass-panel p-6 rounded-2xl border border-cyan-400/20 shadow-[0_0_30px_rgba(6,182,212,0.05)] animate-in fade-in duration-250">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-3">
                  <CreditCard className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-xs font-orbitron font-bold text-cyan-400 uppercase tracking-widest">
                    Stripe Payment Configuration (Dynamic DB settings)
                  </h4>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 @md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">
                        Stripe Publishable Key
                      </label>
                      <input
                        type="text"
                        value={stripePub}
                        onChange={(e) => setStripePub(e.target.value)}
                        placeholder="pk_live_..."
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">
                        Stripe Secret Key
                      </label>
                      <input
                        type="password"
                        value={stripeSecret}
                        onChange={(e) => setStripeSecret(e.target.value)}
                        placeholder="••••••••••••••••••••••••"
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">
                      Stripe Webhook Secret
                    </label>
                    <input
                      type="password"
                      value={stripeWebhook}
                      onChange={(e) => setStripeWebhook(e.target.value)}
                      placeholder="whsec_..."
                      className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-mono"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={async () => {
                      const pubRes = await saveSystemSetting("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY", stripePub);
                      const secRes = await saveSystemSetting("STRIPE_SECRET_KEY", stripeSecret);
                      const webRes = await saveSystemSetting("STRIPE_WEBHOOK_SECRET", stripeWebhook);
                      if (pubRes.error || secRes.error || webRes.error) {
                        alert("⚠️ Error saving Stripe configurations to database.");
                      } else {
                        alert("✅ Stripe settings updated successfully in database!");
                      }
                    }}
                    className="bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-xs py-2.5 px-4 rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>SAVE CONFIGURATION</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ─── CLIENT / VISITOR DASHBOARD HUB ─── */}
        {authSession.role !== "ADMIN" && (
          <>
            {/* Left diagnostics and invoices column */}
            <div className="@lg:col-span-8 space-y-6">
              {/* Live Diagnostics HUD */}
              <div className="grid grid-cols-1 @md:grid-cols-3 gap-4">
                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="flex justify-between items-center text-[10px] font-orbitron text-cyan-400 mb-2">
                    <span>CPU OVERHEAD</span>
                    <Cpu className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-white font-orbitron">{clientCpu}%</span>
                    <span className="text-[8px] text-gray-500 font-mono">NOMINAL</span>
                  </div>
                  <div className="h-1 w-full bg-black/40 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-cyan-400 transition-all duration-1000" style={{ width: `${clientCpu}%` }} />
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="flex justify-between items-center text-[10px] font-orbitron text-pink-500 mb-2">
                    <span>DATABASE HEAP</span>
                    <Server className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-white font-orbitron">{clientRam}%</span>
                    <span className="text-[8px] text-gray-500 font-mono">POSTGRES</span>
                  </div>
                  <div className="h-1 w-full bg-black/40 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-pink-500 transition-all duration-1000" style={{ width: `${clientRam}%` }} />
                  </div>
                </div>

                <div className="glass-panel p-4 rounded-xl border border-white/5 relative overflow-hidden">
                  <div className="flex justify-between items-center text-[10px] font-orbitron text-emerald-400 mb-2">
                    <span>PING LATENCY</span>
                    <Globe className="w-3.5 h-3.5" />
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-extrabold text-white font-orbitron">{clientPing}ms</span>
                    <span className="text-[8px] text-gray-500 font-mono">RESPONSE</span>
                  </div>
                  <div className="h-1 w-full bg-black/40 rounded-full mt-3 overflow-hidden">
                    <div className="h-full bg-emerald-400 transition-all duration-1000" style={{ width: `${(clientPing / 28) * 100}%` }} />
                  </div>
                </div>
              </div>

              {/* Active Subscription Box */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                  <Server className="w-4 h-4 text-emerald-400" />
                  <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                    ACTIVE SUBSCRIPTION NODE
                  </h4>
                </div>

                {clientSubscription ? (
                  <div className="grid grid-cols-1 @md:grid-cols-2 gap-6 text-[11px] font-mono leading-relaxed text-gray-300">
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-500">PLAN TIER:</span>&nbsp;
                        <span className="text-amber-400 font-bold font-orbitron">{clientSubscription.plan.toUpperCase()}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">BILLING CYCLE:</span>&nbsp;
                        <span className="text-white font-bold">{clientSubscription.billing_cycle}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">LICENSED ZONES:</span>&nbsp;
                        <span className="text-white font-bold">{clientSubscription.zones} active modules</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div>
                        <span className="text-gray-500">PERIODIC RENTAL:</span>&nbsp;
                        <span className="text-emerald-400 font-bold font-orbitron">${Number(clientSubscription.price).toLocaleString()} USD</span>
                      </div>
                      <div>
                        <span className="text-gray-500">STATUS STATE:</span>&nbsp;
                        <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-[9px] font-orbitron font-bold">
                          {clientSubscription.status.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-500">NEXT AUTO-RENEW:</span>&nbsp;
                        <span className="text-cyan-400 font-bold">{clientSubscription.next_billing || "Perpetual License Handover"}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-6">
                    <p className="text-xs text-gray-500 font-mono mb-4">No active SaaS subscription or license handover has been linked to this client ID.</p>
                    <button
                      onClick={() => setActiveTab("pricing")}
                      className="bg-emerald-500 hover:bg-emerald-400 text-black font-orbitron font-bold text-xs py-2 px-4 rounded-xl transition-all cursor-pointer shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                    >
                      ACQUIRE LICENSE NOW
                    </button>
                  </div>
                )}
              </div>

              {/* Software Deployment & Setup Center */}
              <div className="glass-panel p-6 rounded-2xl border border-cyan-500/10 shadow-[0_0_20px_rgba(6,182,212,0.05)]">
                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-cyan-400" />
                    <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                      📥 Software Deployment & Setup Center (S-SDG)
                    </h4>
                  </div>
                  <span className="text-[8px] font-orbitron text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full uppercase tracking-widest">
                    Enterprise Nodes
                  </span>
                </div>

                <p className="text-[10px] text-gray-400 leading-relaxed mb-4">
                  Deploy your purchased enterprise solutions locally on your Windows PC. Choose a product below to view your cryptographic license key, download the standalone installer, or launch the automated AI Setup Simulator.
                </p>

                {/* Product List */}
                <div className="space-y-3 mb-6">
                  {[
                    { name: "Miracle POS", version: "v2.1.4", license: "MPOS-FULL-2026-VIGT", description: "Point of Sale local terminal node.", color: "text-cyan-400 bg-cyan-500/5 border-cyan-500/15" },
                    { name: "Miracle HMS", version: "v1.9.2", license: "MHMS-FULL-2026-VIGT", description: "Hospitality and room management local core.", color: "text-amber-400 bg-amber-500/5 border-amber-500/15" }
                  ].map((prod) => (
                    <div key={prod.name} className="bg-black/40 p-4 rounded-xl border border-white/5 flex flex-col @md:flex-row justify-between items-start @md:items-center gap-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-orbitron font-bold text-white">{prod.name}</span>
                          <span className="text-[8px] font-mono text-gray-500">{prod.version}</span>
                        </div>
                        <p className="text-[10px] text-gray-500">{prod.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-[9px] text-gray-500 font-mono">LICENSE:</span>
                          <span className="text-[9px] font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded select-all cursor-pointer" title="Click to select and copy key">
                            {prod.license}
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 w-full @md:w-auto">
                        <button
                          onClick={() => {
                            const element = document.createElement("a");
                            const fileContent = 
                              `VIGILANT IT SOLUTION -- SECURE DOWNLOAD MANAGER\n` +
                              `================================================\n\n` +
                              `Product   : ${prod.name} ${prod.version}\n` +
                              `License   : ${prod.license}\n` +
                              `Status    : AUTHENTICATED\n` +
                              `HWID      : Bound to local machine fingerprint\n\n` +
                              `INSTRUCTIONS:\n` +
                              `1. Double-click the installer executable on your Windows PC.\n` +
                              `2. Run the system diagnostics scan to configure isolated runtimes.\n` +
                              `3. Enter your license key: ${prod.license} when prompted.\n` +
                              `4. Launch local service node.\n\n` +
                              `Vigilant Support: support@vigilantitsolution.com`;
                            
                            const file = new Blob([fileContent], { type: 'text/plain' });
                            element.href = URL.createObjectURL(file);
                            element.download = `Miracle_${prod.name === "Miracle POS" ? "POS" : "HMS"}_Setup.txt`;
                            document.body.appendChild(element);
                            element.click();
                            document.body.removeChild(element);
                          }}
                          className="flex-1 @md:flex-none bg-white/5 hover:bg-white/10 border border-white/10 text-white font-orbitron font-bold text-[9px] px-3 py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Download className="w-3 h-3" />
                          <span>GET EXE</span>
                        </button>
                        <button
                          onClick={() => handleLaunchSimulator(prod.name)}
                          className="flex-1 @md:flex-none bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-[9px] px-3 py-2 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3" />
                          <span>RUN SETUP SIMULATOR</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Setup Simulator Terminal */}
                {simProduct && (
                  <div className="bg-[#020508] border border-cyan-500/30 rounded-xl overflow-hidden animate-in slide-in-from-top-4 duration-300">
                    {/* Terminal Header */}
                    <div className="bg-black/80 border-b border-cyan-500/20 px-4 py-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                        <span className="text-[10px] font-mono text-cyan-400 ml-2">AGI Setup Shell -- {simProduct}</span>
                      </div>
                      <button
                        onClick={() => setSimProduct(null)}
                        className="text-gray-500 hover:text-white transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Terminal Logs */}
                    <div className="p-4 font-mono text-[10px] space-y-1.5 h-56 overflow-y-auto bg-black/60 scrollbar-thin">
                      {simLogs.map((log, index) => (
                        <div key={index} className={
                          log.includes("[SUCCESS]") ? "text-emerald-400" :
                          log.includes("[DIAGNOSTIC]") ? "text-cyan-400" :
                          log.includes("[INSTALL]") ? "text-amber-400" :
                          log.includes("[DOWNLOAD]") ? "text-purple-400" : "text-gray-300"
                        }>
                          {log}
                        </div>
                      ))}
                    </div>

                    {/* Action Bar based on Step */}
                    <div className="bg-black/40 border-t border-cyan-500/10 p-3 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-16 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-cyan-400 transition-all duration-300" style={{ width: `${simProgress}%` }} />
                        </div>
                        <span className="text-[8px] font-mono text-gray-500">{simProgress}%</span>
                      </div>

                      <div className="flex items-center gap-2">
                        {simStep === "permissions" && (
                          <div className="flex flex-col items-end gap-2 max-w-md">
                            <span className="text-[8px] text-amber-400 font-sans text-right">
                              ⚠️ Installer needs permission to configure isolated runtimes (Python/Node) securely inside local sandbox. Zero Data Leakage.
                            </span>
                            <button
                              onClick={handleStartInstallation}
                              className="bg-emerald-500 hover:bg-emerald-400 text-black font-orbitron font-bold text-[9px] px-4 py-2 rounded-lg transition-all cursor-pointer"
                            >
                              GRANT PERMISSION & INSTALL
                            </button>
                          </div>
                        )}
                        {simStep === "complete" && (
                          <div className="flex gap-2">
                            <button
                              onClick={handleExportDiagnostics}
                              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white font-orbitron font-bold text-[9px] px-3 py-2 rounded-lg transition-all cursor-pointer"
                            >
                              EXPORT DIAGNOSTICS TO TICKET
                            </button>
                            <button
                              onClick={async () => {
                                const targetUrl = simProduct === "Miracle POS" ? "http://localhost:3000" : "http://localhost:3001";
                                try {
                                  const controller = new AbortController();
                                  const timeoutId = setTimeout(() => controller.abort(), 1200);
                                  await fetch(targetUrl, { mode: "no-cors", signal: controller.signal });
                                  clearTimeout(timeoutId);
                                  window.open(targetUrl, "_blank");
                                } catch (err) {
                                  alert(
                                    `⚠️ LOCAL SERVICE NODE NOT FOUND\n\n` +
                                    `It looks like the local ${simProduct} engine is not running on your PC yet.\n\n` +
                                    `To deploy and run it:\n` +
                                    `1. Click "GET EXE" above to download the setup package.\n` +
                                    `2. Run the installer to configure your local sandbox environment.\n` +
                                    `3. Once the installer completes and starts the background service, click this launch button again!`
                                  );
                                }
                              }}
                              className="bg-green-500 hover:bg-green-400 text-black font-orbitron font-bold text-[9px] px-3 py-2 rounded-lg transition-all cursor-pointer"
                            >
                              LAUNCH LOCAL ENGINE
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Invoices Ledger */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                  <CreditCard className="w-4 h-4 text-cyan-400" />
                  <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                    INVOICES & RECEIPTS LEDGER
                  </h4>
                </div>

                {clientInvoices.length === 0 ? (
                  <div className="text-center py-6 text-xs text-gray-500 font-mono">
                    No invoicing transaction logs found on this secure database node.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-[10px] font-mono border-collapse">
                      <thead>
                        <tr className="border-b border-white/10 text-[8px] font-orbitron text-gray-500 uppercase tracking-widest">
                          <th className="px-2 py-2 text-left">Invoice ID</th>
                          <th className="px-2 py-2 text-left">Date</th>
                          <th className="px-2 py-2 text-left">Description</th>
                          <th className="px-2 py-2 text-left">Amount</th>
                          <th className="px-2 py-2 text-left">Status</th>
                          <th className="px-2 py-2 text-left">Download</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clientInvoices.map((inv: any) => (
                          <tr key={inv.id} className="border-b border-white/5 transition-colors hover:bg-white/[0.02]">
                            <td className="px-2 py-2 text-cyan-400 font-bold whitespace-nowrap">{inv.id.substring(0, 8).toUpperCase()}</td>
                            <td className="px-2 py-2 text-gray-400 whitespace-nowrap">{new Date(inv.created_at).toISOString().split('T')[0]}</td>
                            <td className="px-2 py-2 text-white">{inv.description}</td>
                            <td className="px-2 py-2 text-emerald-400 font-bold whitespace-nowrap">${Number(inv.amount).toLocaleString()}.00</td>
                            <td className="px-2 py-2">
                              <span className={`px-1.5 py-0.5 rounded text-[8px] font-orbitron ${
                                inv.status === "paid" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                              }`}>
                                {inv.status.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-2 py-2">
                              <button
                                onClick={() => window.open(`/api/invoices/download?invoiceId=${inv.id}`, "_blank")}
                                className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-2 py-0.5 rounded text-[8px] font-orbitron font-bold transition-all cursor-pointer flex items-center gap-1"
                              >
                                <Save className="w-2.5 h-2.5" />
                                <span>GET PDF</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* SLA Support Ticket Form */}
              <div className="glass-panel p-6 rounded-2xl border border-white/5">
                <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider mb-4 border-b border-white/5 pb-2">
                  SLA Support Portal — Submit Request
                </h4>

                <form onSubmit={handleTicketSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 @md:grid-cols-3 gap-4">
                    <div className="flex flex-col gap-1 col-span-2">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Ticket Summary</label>
                      <input
                        type="text"
                        required
                        value={ticketSubject}
                        onChange={(e) => setTicketSubject(e.target.value)}
                        placeholder="e.g., Minor checkout lag on Z-08 terminal"
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">SLA Priority Tier</label>
                      <select
                        value={ticketPriority}
                        onChange={(e) => setTicketPriority(e.target.value)}
                        className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-orbitron"
                      >
                        <option value="Low">Low (Standard)</option>
                        <option value="Medium">Medium (Corporate)</option>
                        <option value="High">High (Critical 4h)</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Description of Fracture / Request</label>
                    <textarea
                      required
                      rows={3}
                      value={ticketDesc}
                      onChange={(e) => setTicketDesc(e.target.value)}
                      placeholder="Detail operations lag, database connection parameters, or zone details..."
                      className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400/50 font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-cyan-500 hover:bg-cyan-400 text-black font-orbitron font-bold text-[10px] px-5 py-2.5 rounded-lg transition-colors shadow-[0_0_10px_rgba(6,182,212,0.15)] cursor-pointer"
                  >
                    DISPATCH TICKET TO VIGILANT LEDGER
                  </button>
                </form>

                {/* Recent Tickets Queue */}
                <div className="mt-6 space-y-2">
                  <h5 className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-wider">Recent Tickets Log</h5>
                  <div className="space-y-1.5">
                    {clientTickets.map((t: any) => (
                      <div key={t.id} className="bg-black/40 p-3 rounded-lg border border-white/5 flex justify-between items-center text-[10px] font-mono">
                        <div className="flex gap-2 items-center">
                          <span className="text-gray-500">#{String(t.id).substring(0, 5)}</span>
                          <span className="text-white font-sans">{t.subject}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">[{new Date(t.created_at || t.date || "").toISOString().split('T')[0]}]</span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold font-orbitron ${
                            t.priority === "High" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-cyan-500/10 text-cyan-400 border border-cyan-400/20"
                          }`}>
                            {t.priority}
                          </span>
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold font-orbitron ${
                            t.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-400/20" : "bg-pink-500/10 text-pink-400 border border-pink-500/20 animate-pulse"
                          }`}>
                            {t.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Collapsible Token Request Portal */}
            <div className="@lg:col-span-4 flex flex-col gap-6">
              <div className="glass-panel p-6 rounded-2xl border border-white/5">
                <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                  <h4 className="text-xs font-orbitron font-bold text-white uppercase tracking-wider">
                    AGI Custom Dev Tokens
                  </h4>
                  <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 border border-amber-500/20 px-2.5 py-0.5 rounded-lg animate-pulse">
                    {clientTokensVal} TOKENS
                  </span>
                </div>

                {clientTokensVal < 1 && (
                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 text-[10px] text-amber-300 font-mono mb-4 leading-normal flex gap-2">
                    <ShieldAlert className="w-4 h-4 shrink-0 text-amber-400" />
                    <span>Your token balance is depleted. Upgrade modules require pre-purchased tokens. Buy tokens below.</span>
                  </div>
                )}

                <p className="text-[10px] text-gray-400 leading-relaxed mb-4">
                  Submit custom module requests directly to our compiler. Redeeming a token notifies the Vigilant team to write, test, and sync code parameters.
                </p>

                <form onSubmit={handleFeatureRequest} className="space-y-3">
                  <div className="flex flex-col gap-1">
                    <label className="text-[9px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Operational Feature Request</label>
                    <textarea
                      required
                      rows={3}
                      value={featureRequestText}
                      onChange={(e) => setFeatureRequestText(e.target.value)}
                      placeholder="e.g., Create automatic barcode sync on Z-28 boutiques checkout."
                      className="bg-black/60 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-400/50 font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={clientTokensVal < 1}
                    className="w-full bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-black font-orbitron font-bold text-[10px] py-2.5 rounded-xl transition-all duration-300 shadow-[0_0_10px_rgba(245,158,11,0.15)] cursor-pointer"
                  >
                    REDEEM 1 TOKEN & TRANSMIT
                  </button>
                </form>

                {/* Inline Upgrade Tokens Purchase Panel */}
                <div className="border-t border-white/5 pt-4 mt-6 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-orbitron font-bold text-gray-400 uppercase tracking-wider">Buy Dev Upgrade Tokens</span>
                    <span className="text-[9px] text-gray-500 font-mono">$500 USD / ea</span>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min="1"
                      defaultValue="1"
                      id="buy-token-qty"
                      className="bg-black/60 border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-amber-400/50 font-mono w-16 text-center"
                    />
                    <button
                      type="button"
                      onClick={async () => {
                        const qtyInput = document.getElementById("buy-token-qty") as HTMLInputElement;
                        const qty = parseInt(qtyInput?.value || "1");
                        
                        const session = await getSession();
                        if (!session?.user) {
                          alert("Please log in to purchase tokens.");
                          return;
                        }
                        const profile = await getClientProfile(session.user.id);
                        if (!profile) {
                          alert("Profile not found.");
                          return;
                        }

                        try {
                          const res = await fetch("/api/tokens/purchase", {
                            method: "POST",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({
                              clientId: profile.id,
                              clientEmail: profile.email,
                              qty
                            })
                          });
                          const data = await res.json();
                          if (res.ok && data.url) {
                            window.location.href = data.url;
                          } else {
                            alert(`Purchase failed: ${data.error}`);
                          }
                        } catch (err: any) {
                          alert(`Error: ${err.message}`);
                        }
                      }}
                      className="flex-1 bg-amber-500 hover:bg-amber-400 text-black font-orbitron font-bold text-[10px] py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      PURCHASE TOKENS
                    </button>
                  </div>
                </div>

                {/* Token Transaction logs */}
                {tokenTransactions.length > 0 && (
                  <div className="mt-6 border-t border-white/5 pt-4 space-y-2">
                    <h5 className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-wider">Token Transactions Ledger</h5>
                    <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                      {tokenTransactions.map((tx: any) => (
                        <div key={tx.id} className="bg-black/40 p-2.5 rounded-lg border border-white/5 text-[9px] font-mono flex justify-between items-center">
                          <div className="space-y-0.5">
                            <div className="text-gray-300 font-sans">{tx.description}</div>
                            <div className="text-gray-500 text-[8px]">{new Date(tx.created_at).toLocaleDateString()}</div>
                          </div>
                          <div className={`font-bold font-orbitron shrink-0 ${tx.type === "purchase" ? "text-emerald-400" : "text-amber-500"}`}>
                            {tx.type === "purchase" ? "+" : "-"}{tx.amount}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Pending Features Queue */}
                {clientFeatures.length > 0 && (
                  <div className="mt-6 border-t border-white/5 pt-4 space-y-2">
                    <h5 className="text-[9px] font-orbitron font-bold text-gray-500 uppercase tracking-wider">Custom Queue status</h5>
                    <div className="space-y-1.5">
                      {clientFeatures.map((f: any) => (
                        <div key={f.id} className="bg-black/40 p-3 rounded-lg border border-white/5 text-[10px] font-mono space-y-1">
                          <div className="flex justify-between font-semibold text-amber-400">
                            <span>REQ #{f.id}</span>
                            <span>-1 TOKEN</span>
                          </div>
                          <p className="text-gray-300 font-sans leading-relaxed text-[9px]">{f.request}</p>
                          <div className="text-[8px] text-cyan-400 font-orbitron tracking-wider pt-1 flex items-center gap-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />
                            {f.status}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    );
}
