import React, { useState } from "react"
import { Menu, Sparkles, X } from "lucide-react"
import { Link } from "react-router-dom"

const links = [
  ["Home", "/"],
  ["Catalog", "/catalog"],
  ["Rankings", "/rankings"],
  ["Pricing", "/#pricing"],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav className="mx-auto max-w-[120rem] rounded-full border border-black/[0.08] bg-white/80 px-5 py-3 shadow-sm backdrop-blur-xl" aria-label="Main navigation">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight focus-visible:ring-2 focus-visible:ring-[#0047FF]">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#09090B] text-white"><Sparkles size={17} /></span>Titanium
          </Link>
          <div className="hidden items-center gap-8 md:flex">
            {links.map(([label, href]) =>
              href.startsWith("/#") ? (
                <a key={href} href={href} className="text-sm font-semibold text-black/60 transition hover:text-black focus-visible:ring-2 focus-visible:ring-[#0047FF]">{label}</a>
              ) : (
                <Link key={href} to={href} className="text-sm font-semibold text-black/60 transition hover:text-black focus-visible:ring-2 focus-visible:ring-[#0047FF]">{label}</Link>
              )
            )}
          </div>
          <Link to="/catalog" className="hidden rounded-full bg-[#0047FF] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 md:block">
            Browse Streamers
          </Link>
          <button onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation" className="rounded-full p-2 focus-visible:ring-2 focus-visible:ring-[#0047FF] md:hidden">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="grid gap-2 pt-4 md:hidden">
            {links.map(([label, href]) =>
              href.startsWith("/#") ? (
                <a key={href} href={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-black/5">{label}</a>
              ) : (
                <Link key={href} to={href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 font-semibold hover:bg-black/5">{label}</Link>
              )
            )}
            <Link to="/catalog" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-[#0047FF] px-5 py-3 text-center font-semibold text-white">Browse Streamers</Link>
          </div>
        )}
      </nav>
    </header>
  )
}
