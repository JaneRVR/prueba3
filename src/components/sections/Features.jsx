import React from "react";
import { BarChart3, LockKeyhole, Palette, ShieldCheck } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";

const features = [
  [ShieldCheck, "Grounded, never guessing", "Aether answers exclusively from your approved sources, with traceable citations and confidence controls.", "md:col-span-2"],
  [Palette, "Deeply on-brand", "Shape every detail—from tone and colors to position, prompts, and escalation paths.", ""],
  [BarChart3, "Signals in real time", "See what visitors ask, where answers fall short, and which conversations convert.", ""],
  [LockKeyhole, "Security by design", "Encryption, strict access controls, and data isolation keep every conversation protected.", "md:col-span-2"],
];
export default function Features() {
  return (
    <section id="features" className="scroll-mt-28 px-6 py-24 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[120rem]"><SectionHeading eyebrow="Quietly powerful" title="Intelligence without the uncertainty." body="Everything you need to deliver accurate support at scale—without losing your identity or control." />
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{features.map(([Icon, title, body, span], index) => <GlassCard key={title} className={`group relative min-h-[320px] overflow-hidden p-8 transition duration-500 hover:-translate-y-1 hover:border-[#0047FF]/30 sm:p-10 ${span}`}><div className={`absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl ${index % 2 ? "bg-[#8B5CF6]/10" : "bg-[#0047FF]/10"}`} /><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#09090B] text-white"><Icon size={22} /></span><div className="absolute bottom-8 left-8 right-8 sm:bottom-10 sm:left-10 sm:right-10"><h3 className="text-2xl font-bold tracking-tight">{title}</h3><p className="mt-3 max-w-xl leading-7 text-black/55">{body}</p></div></GlassCard>)}</div>
      </div>
    </section>
  );
}