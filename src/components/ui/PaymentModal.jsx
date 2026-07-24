import React, { useEffect, useRef, useState } from "react"
import { ArrowRight, Landmark, WalletCards, X } from "lucide-react"
import { addSimulatedOrder } from "@/data/localDb"

export default function PaymentModal({ plan, onClose }) {
  const [method, setMethod] = useState("mercado")
  const [message, setMessage] = useState("")
  const closeRef = useRef(null)
  useEffect(() => { closeRef.current?.focus(); const key = (e) => e.key === "Escape" && onClose(); document.addEventListener("keydown", key); return () => document.removeEventListener("keydown", key); }, [onClose])

  const handleContinue = () => {
    addSimulatedOrder({
      plan,
      method,
      price: plan === "Scale" ? 79 : plan === "Enterprise" ? 199 : 29,
    })
    setMessage("Checkout simulation ready — your plan is reserved. (Demo data saved to localStorage.)")
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="payment-title" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="ml-auto flex h-full w-full max-w-xl animate-drawer flex-col overflow-y-auto bg-[#F9FAFB] p-6 shadow-2xl sm:p-10">
        <button ref={closeRef} onClick={onClose} aria-label="Close payment options" className="ml-auto rounded-full border border-black/10 p-3 hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-[#0047FF]"><X /></button>
        <p className="mt-8 text-sm font-bold uppercase tracking-[0.2em] text-[#0047FF]">Secure checkout</p>
        <h2 id="payment-title" className="mt-3 font-display text-4xl font-bold tracking-tight">Choose how to activate {plan}.</h2>
        <div className="mt-8 grid grid-cols-2 gap-3">
          <button onClick={() => setMethod("mercado")} className={`rounded-2xl border p-4 text-left font-semibold focus-visible:ring-2 focus-visible:ring-[#0047FF] ${method === "mercado" ? "border-[#0047FF] bg-blue-50" : "border-black/10 bg-white"}`}>
            <WalletCards className="mb-3 text-[#0047FF]" />Mercado Pago
          </button>
          <button onClick={() => setMethod("bank")} className={`rounded-2xl border p-4 text-left font-semibold focus-visible:ring-2 focus-visible:ring-[#0047FF] ${method === "bank" ? "border-[#0047FF] bg-blue-50" : "border-black/10 bg-white"}`}>
            <Landmark className="mb-3 text-[#0047FF]" />Bank transfer
          </button>
        </div>
        <div className="mt-8">
          {method === "mercado" ? (
            <div>
              <p className="leading-7 text-black/60">Continue to Mercado Pago to pay securely with your preferred card or account balance.</p>
              <button onClick={handleContinue} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#009EE3] px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#0047FF]">
                Continue with Mercado Pago <ArrowRight size={18} />
              </button>
              {message && <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800" role="status">{message}</p>}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl bg-black/[0.04] p-5">
                <p className="text-sm font-bold uppercase tracking-wider text-black/40">Transfer details</p>
                <dl className="mt-4 grid gap-3 text-sm">
                  <div className="flex justify-between gap-4"><dt>Alias</dt><dd className="font-mono font-semibold">TITANIUM.AGENCY</dd></div>
                  <div className="flex justify-between gap-4"><dt>CBU</dt><dd className="font-mono font-semibold">0000003100012345678901</dd></div>
                  <div className="flex justify-between gap-4"><dt>Account</dt><dd className="font-semibold">Titanium Agency SA</dd></div>
                </dl>
              </div>
              <button onClick={handleContinue} className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0047FF] px-6 py-4 font-semibold text-white transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#0047FF]">
                Confirm Bank Transfer <ArrowRight size={18} />
              </button>
              {message && <p className="mt-4 rounded-xl bg-emerald-50 p-4 text-sm font-semibold text-emerald-800" role="status">{message}</p>}
            </div>
          )}
        </div>
        <p className="mt-auto pt-10 text-center text-xs leading-5 text-black/40">This is a demo simulation. No real payment is processed.</p>
      </div>
    </div>
  )
}
