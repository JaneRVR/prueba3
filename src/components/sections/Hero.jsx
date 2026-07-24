import React from "react";
import { ArrowRight, Check } from "lucide-react";
import ChatMockup from "@/components/ui/ChatMockup";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-6 pb-24 pt-36 lg:px-12 lg:pb-36 lg:pt-44">
      <div className="data-mist absolute inset-0 -z-10 opacity-60" />
      <div className="mx-auto grid max-w-[120rem] items-center gap-16 lg:grid-cols-2">
        <div><p className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur"><span className="h-2 w-2 rounded-full bg-[#8B5CF6] shadow-[0_0_12px_#8B5CF6]" />AI support, precisely yours</p>
          <h1 className="text-balance font-display text-6xl font-bold leading-[0.88] tracking-[-0.055em] text-[#09090B] sm:text-7xl xl:text-8xl">Your website, <span className="text-[#0047FF]">articulated</span> by AI.</h1>
          <p className="mt-8 max-w-xl text-xl leading-8 text-black/60">Deploy a custom-trained concierge that understands your content, speaks in your brand voice, and turns every visit into a helpful conversation.</p>
          <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center"><a href="#pricing" className="group inline-flex items-center gap-3 rounded-full bg-[#0047FF] px-8 py-4 font-semibold text-white shadow-[0_14px_40px_rgba(0,71,255,0.25)] transition hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#0047FF] focus-visible:ring-offset-2">Try for free <ArrowRight size={19} className="transition group-hover:translate-x-1" /></a><span className="flex items-center gap-2 text-sm font-semibold text-black/50"><Check size={17} className="text-[#0047FF]" />No credit card required</span></div>
        </div>
        <div className="h-[610px] min-w-0"><ChatMockup /></div>
      </div>
    </section>
  );
}