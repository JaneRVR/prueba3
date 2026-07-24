import React from "react";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-6 pb-8 pt-24 lg:px-12">
      <div className="mx-auto max-w-[120rem] rounded-[2rem] bg-[#09090B] p-8 text-white sm:p-12">
        <div className="grid gap-12 border-b border-white/15 pb-12 md:grid-cols-2"><div><div className="flex items-center gap-2 font-display text-2xl font-bold"><Sparkles className="text-[#8B5CF6]" />Aether</div><p className="mt-5 max-w-md text-lg leading-8 text-white/60">The invisible concierge that gives every website a clear, accurate, and beautifully on-brand voice.</p></div><div className="md:text-right"><p className="text-sm font-bold uppercase tracking-[0.2em] text-white/40">Start a conversation</p><a href="mailto:hello@aether.ai" className="mt-4 inline-flex items-center gap-2 text-2xl font-semibold hover:text-[#8B5CF6] focus-visible:ring-2 focus-visible:ring-white">hello@aether.ai <ArrowUpRight /></a></div></div>
        <div className="flex flex-col gap-4 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Aether Intelligence.</p><div className="flex gap-6"><a href="#about" className="hover:text-white">About</a><a href="mailto:privacy@aether.ai" className="hover:text-white">Privacy</a><a href="mailto:legal@aether.ai" className="hover:text-white">Terms</a></div></div>
      </div>
    </footer>
  );
}