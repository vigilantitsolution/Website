"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { CheckCircle2, ArrowRight, Phone, Mail } from "lucide-react";

function SuccessContent() {
  const params     = useSearchParams();
  const ref        = params.get("ref")        || "—";
  const sessionId  = params.get("session_id") || "";
  const [count, setCount] = useState(8);

  useEffect(() => {
    const t = setInterval(() => setCount((c) => {
      if (c <= 1) { clearInterval(t); window.location.href = "/"; }
      return c - 1;
    }), 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <main className="min-h-screen bg-[#030712] flex items-center justify-center p-6">
      {/* Background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/5 blur-[120px]" />
      </div>

      <div className="w-full max-w-lg relative">
        {/* Card */}
        <div className="bg-black/60 border border-emerald-400/30 rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(16,185,129,0.12)]">

          {/* Header bar */}
          <div className="bg-gradient-to-r from-emerald-950/80 to-black/80 border-b border-emerald-400/20 px-6 py-4 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_#10b981]" />
            <span className="text-[10px] font-black font-orbitron text-emerald-400 tracking-widest uppercase">
              PAYMENT CONFIRMED — VIGILANT IT SOLUTION
            </span>
          </div>

          <div className="p-8 flex flex-col items-center text-center gap-6">
            {/* Icon */}
            <div className="relative">
              <div className="w-20 h-20 rounded-full bg-emerald-500/10 border-2 border-emerald-400/30 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-emerald-400/20 scale-125 animate-ping opacity-30" />
            </div>

            {/* Title */}
            <div>
              <h1 className="text-2xl font-black font-orbitron text-white uppercase tracking-wider mb-2">
                Order Received!
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                Your payment has been processed successfully. Our team will contact you within <span className="text-emerald-400 font-bold">2 business hours</span> to confirm your Miracle OS deployment schedule.
              </p>
            </div>

            {/* Order reference */}
            <div className="w-full bg-black/60 border border-emerald-400/20 rounded-2xl p-4 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest">Purchase Order Ref</span>
                <span className="text-xs font-black font-mono text-emerald-400">{ref}</span>
              </div>
              {sessionId && (
                <div className="flex justify-between items-center">
                  <span className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest">Stripe Session</span>
                  <span className="text-[9px] font-mono text-gray-600 truncate max-w-[200px]">{sessionId.slice(0, 24)}…</span>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest">Status</span>
                <span className="text-[9px] font-black font-orbitron text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-400/20">✓ PAID</span>
              </div>
            </div>

            {/* Contact */}
            <div className="w-full grid grid-cols-2 gap-3">
              <a href="https://wa.me/8801711477509" target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/20 hover:border-emerald-400/40 text-emerald-300 font-orbitron font-bold text-[9px] py-3 rounded-xl transition-all uppercase tracking-widest">
                <Phone className="w-3.5 h-3.5" /> WhatsApp Us
              </a>
              <a href="mailto:info@vigilantitsolution.com"
                className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-gray-300 font-orbitron font-bold text-[9px] py-3 rounded-xl transition-all uppercase tracking-widest">
                <Mail className="w-3.5 h-3.5" /> Email Us
              </a>
            </div>

            {/* Auto redirect */}
            <div className="flex items-center gap-2 text-[9px] text-gray-600 font-orbitron">
              <ArrowRight className="w-3 h-3" />
              Returning to home in <span className="text-cyan-400 font-bold mx-1">{count}s</span>
            </div>
          </div>
        </div>

        {/* Stripe trust badge */}
        <p className="text-center text-[8px] text-gray-700 mt-4 font-mono">
          Payment secured by Stripe · PCI DSS Level 1 Certified · 256-bit SSL Encryption
        </p>
      </div>
    </main>
  );
}

export default function PaymentSuccessPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-400/40 border-t-emerald-400 rounded-full animate-spin" />
      </main>
    }>
      <SuccessContent />
    </Suspense>
  );
}
