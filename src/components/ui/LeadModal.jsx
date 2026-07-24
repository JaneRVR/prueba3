import React, { useState } from 'react'
import { X, Mail, User, Send } from 'lucide-react'
import { addAcademyLead, addSimulatedOrder } from '@/data/localDb'

export default function LeadModal({ streamer, onClose }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    addAcademyLead({ streamerId: streamer.id, streamerName: streamer.name, name, email, message })
    addSimulatedOrder({
      streamerId: streamer.id,
      streamerName: streamer.name,
      clientName: name,
      clientEmail: email,
      price: streamer.pricePerHour,
    })
    setSubmitted(true)
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/25 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl relative animate-in">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 hover:bg-black/5"
          aria-label="Close"
        >
          <X size={18} />
        </button>

        {submitted ? (
          <div className="text-center py-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-4">
              <Send className="w-7 h-7 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Request Sent!</h3>
            <p className="text-black/60 text-sm">
              Your booking request for <strong>{streamer.name}</strong> has been logged.
              This is a demo simulation — no real action was taken.
            </p>
            <button
              onClick={onClose}
              className="mt-6 rounded-full bg-[#0047FF] px-6 py-2.5 text-sm font-semibold text-white"
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 mb-6">
              <img src={streamer.avatar} alt="" className="w-12 h-12 rounded-full bg-slate-100" />
              <div>
                <h3 className="font-bold">{streamer.name}</h3>
                <p className="text-sm text-black/50">${streamer.pricePerHour}/hr · {streamer.game}</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5">Your Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047FF]"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047FF]"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5">Message (optional)</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-2.5 rounded-xl border border-black/10 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047FF] resize-none"
                  placeholder="Tell them what you'd like to work on..."
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-[#0047FF] py-3 font-semibold text-white transition hover:-translate-y-0.5"
              >
                Send Request
              </button>
              <p className="text-xs text-center text-black/40">
                Demo mode — no real data is transmitted.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
