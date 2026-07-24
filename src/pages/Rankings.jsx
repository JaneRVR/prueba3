import React, { useState, useEffect } from 'react'
import { Star, DollarSign, Gamepad2, TrendingUp } from 'lucide-react'
import { getStreamers } from '@/data/localDb'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

const SORT_OPTIONS = [
  { key: 'followers', label: 'Most Followers' },
  { key: 'rating', label: 'Highest Rated' },
  { key: 'pricePerHour', label: 'Price (Low-High)' },
  { key: 'ordersCompleted', label: 'Most Sessions' },
]

export default function Rankings() {
  const [sortBy, setSortBy] = useState('followers')
  const [streamers, setStreamers] = useState([])

  useEffect(() => {
    const list = getStreamers()
    const sorted = [...list].sort((a, b) => {
      if (sortBy === 'pricePerHour') return a[sortBy] - b[sortBy]
      return b[sortBy] - a[sortBy]
    })
    setStreamers(sorted)
  }, [sortBy])

  const getMedal = (index) => {
    if (index === 0) return '🥇'
    if (index === 1) return '🥈'
    if (index === 2) return '🥉'
    return null
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9FAFB] text-[#09090B]">
      <Navbar />
      <main className="pt-28 px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-[120rem]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Rankings</h1>
              <p className="mt-2 text-black/60">Top streamers ranked by key metrics.</p>
            </div>
            <div className="flex gap-2">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  onClick={() => setSortBy(opt.key)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    sortBy === opt.key
                      ? 'bg-[#09090B] text-white'
                      : 'bg-white border border-black/10 text-black/60 hover:border-black/30'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {streamers.map((s, index) => (
              <div
                key={s.id}
                className={`rounded-2xl border p-5 flex items-center gap-5 transition hover:-translate-y-0.5 ${
                  index < 3
                    ? 'border-amber-200/60 bg-gradient-to-r from-amber-50/80 to-white shadow-sm'
                    : 'border-black/[0.08] bg-white'
                }`}
              >
                <div className="w-12 text-center shrink-0">
                  {getMedal(index) ? (
                    <span className="text-3xl">{getMedal(index)}</span>
                  ) : (
                    <span className="text-xl font-bold text-black/30">#{index + 1}</span>
                  )}
                </div>
                <img src={s.avatar} alt={s.name} className="w-12 h-12 rounded-full bg-slate-100 shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold">{s.name}</h3>
                    <span className="text-sm text-black/50">{s.username}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-[#0047FF]">
                      <Gamepad2 size={10} /> {s.game}
                    </span>
                  </div>
                  <p className="text-sm text-black/50 mt-0.5 line-clamp-1">{s.description}</p>
                </div>
                <div className="hidden sm:flex items-center gap-6 shrink-0">
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      <Star size={14} className="text-amber-500" /> {s.rating}
                    </div>
                    <p className="text-xs text-black/40">Rating</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      <TrendingUp size={14} className="text-blue-500" /> {s.followers.toLocaleString()}
                    </div>
                    <p className="text-xs text-black/40">Followers</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-sm font-semibold">
                      <DollarSign size={14} className="text-emerald-600" /> {s.pricePerHour}
                    </div>
                    <p className="text-xs text-black/40">/hr</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
