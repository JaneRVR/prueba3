import React, { useState, useEffect } from 'react'
import { Search, Gamepad2, DollarSign, Star, Clock, UserCheck } from 'lucide-react'
import { getStreamers } from '@/data/localDb'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import LeadModal from '@/components/ui/LeadModal'

export default function Catalog() {
  const [streamers, setStreamers] = useState([])
  const [search, setSearch] = useState('')
  const [game, setGame] = useState('')
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    setStreamers(getStreamers({ search, game }))
  }, [search, game])

  const games = [...new Set(streamers.map((s) => s.game))]

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F9FAFB] text-[#09090B]">
      <Navbar />
      <main className="pt-28 px-6 pb-24 lg:px-12">
        <div className="mx-auto max-w-[120rem]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Streamer Catalog</h1>
              <p className="mt-2 text-black/60">Browse and book coaching sessions with top streamers.</p>
            </div>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-black/40" />
                <input
                  type="text"
                  placeholder="Search streamers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-10 pr-4 py-2.5 rounded-full border border-black/10 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#0047FF] w-56"
                />
              </div>
              <select
                value={game}
                onChange={(e) => setGame(e.target.value)}
                className="rounded-full border border-black/10 bg-white px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#0047FF]"
              >
                <option value="">All games</option>
                {games.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>

          {streamers.length === 0 ? (
            <div className="text-center py-20 text-black/40">
              <Gamepad2 className="mx-auto w-12 h-12 mb-4 opacity-30" />
              <p className="text-lg">No streamers match your filters.</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {streamers.map((s) => (
                <article
                  key={s.id}
                  className="rounded-2xl border border-black/[0.08] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={s.avatar}
                      alt={s.name}
                      className="w-14 h-14 rounded-full bg-slate-100"
                    />
                    <div className="min-w-0">
                      <h3 className="font-bold truncate">{s.name}</h3>
                      <p className="text-sm text-black/50 truncate">{s.username}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0047FF]">
                      <Gamepad2 size={12} /> {s.game}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      <Star size={12} /> {s.rating}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                      <UserCheck size={12} /> {s.followers.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm leading-6 text-black/60 line-clamp-2 mb-4">{s.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 font-bold text-lg">
                      <DollarSign size={16} className="text-emerald-600" />
                      {s.pricePerHour}
                      <span className="text-sm font-normal text-black/40">/hr</span>
                    </span>
                    <button
                      onClick={() => setSelected(s)}
                      className="rounded-full bg-[#0047FF] px-5 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                    >
                      Book
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-1 text-xs text-black/40">
                    <Clock size={12} />
                    <span>{s.ordersCompleted} sessions completed</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
      {selected && <LeadModal streamer={selected} onClose={() => setSelected(null)} />}
    </div>
  )
}
