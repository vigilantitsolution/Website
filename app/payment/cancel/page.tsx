"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { XCircle, RotateCcw, Phone } from "lucide-react";

function CancelContent() {
  const params = useSearchParams();
  const ref    = params.get("ref") || "—";

  return (
    <main className="min-h-screen bg-[#030712] flex items-center justify-center p-6">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-amber-500/5 blur-[100px]" />
      </div>

      <div className="w-full max-w-md relative">
        <div className="bg-black/60 border border-amber-400/20 rounded-3xl overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.08)]">

          <div className="bg-gradient-to-r from-amber-950/60 to-black/80 border-b border-amber-400/15 px-6 py-4 flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-[10px] font-black font-orbitron text-amber-400 tracking-widest uppercase">
              PAYMENT CANCELLED — VIGILANT IT SOLUTION
            </span>
          </div>

          <div className="p-8 flex flex-col items-center text-center gap-6">
            <div className="w-16 h-16 rounded-full bg-amber-500/10 border-2 border-amber-400/30 flex items-center justify-center">
              <XCircle className="w-8 h-8 text-amber-400" />
            </div>

            <div>
              <h1 className="text-xl font-black font-orbitron text-white uppercase tracking-wider mb-2">
                Payment Cancelled
              </h1>
              <p className="text-gray-400 text-sm leading-relaxed">
                No charge was made. Your order configuration is still saved — return to the pricing page to try again or contact our team for an alternative payment method.
              </p>
            </div>

            <div className="w-full bg-black/40 border border-white/5 rounded-xl p-3 flex justify-between items-center">
              <span className="text-[9px] font-orbitron text-gray-500 uppercase">Order Ref</span>
              <span className="text-xs font-mono text-amber-400">{ref}</span>
            </div>

            <div className="w-full grid grid-cols-2 gap-3">
              <button
                onClick={() => window.location.href = "/"}
                className="flex items-center justify-center gap-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-400/20 hover:border-cyan-400/40 text-cyan-300 font-orbitron font-bold text-[9px] py-3 rounded-xl transition-all uppercase tracking-widest cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Try Again
              </button>
              <a href="https://wa.me/8801711477509?text=Hi%2C%20I%20need%20help%20with%20payment%20for%20Miracle%20OS"
                target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-400/20 hover:border-emerald-400/40 text-emerald-300 font-orbitron font-bold text-[9px] py-3 rounded-xl transition-all uppercase tracking-widest">
                <Phone className="w-3.5 h-3.5" /> Contact Us
              </a>
            </div>

            {/* Alternative payment methods */}
            <div className="w-full border border-white/5 rounded-xl p-4 text-left space-y-2">
              <p className="text-[9px] font-orbitron text-gray-500 uppercase tracking-widest mb-3">Alternative Payment Options</p>
              {[
                ["Bank Wire / SWIFT", "Details sent on WhatsApp"],
                ["bKash / Nagad", "Local BDT transfer available"],
                ["Wise / Payoneer", "International transfers accepted"],
              ].map(([method, note]) => (
                <div key={method} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                  <span className="text-[9px] text-gray-400 font-mono">
                    <span className="text-white font-semibold">{method}</span> — {note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <p className="text-center text-[8px] text-gray-700 mt-4 font-mono">
          No charges were made · Stripe PCI DSS Level 1 Certified
        </p>
      </div>
    </main>
  );
}

export default function PaymentCancelPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#030712] flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-amber-400/40 border-t-amber-400 rounded-full animate-spin" />
      </main>
    }>
      <CancelContent />
    </Suspense>
  );
}
