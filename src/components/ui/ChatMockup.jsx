import React, { useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";

const replies = {
  "How fast is setup?": "Most teams go live in under five minutes—just add your sources and paste one line of code.",
  "Can I match my brand?": "Absolutely. Colors, voice, position, icon, and responses are all yours to shape.",
};

export default function ChatMockup() {
  const [question, setQuestion] = useState("How fast is setup?");
  return (
    <div className="relative flex h-full items-center justify-center" aria-label="Simulation of the AI Chat Widget">
      <div className="absolute inset-8 overflow-hidden rounded-[3rem] bg-gradient-to-br from-[#0047FF]/10 to-[#8B5CF6]/10" />
      <GlassCard className="relative z-10 mx-6 w-full max-w-md overflow-hidden">
        <div className="flex items-center gap-3 border-b border-black/[0.06] p-5"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#0047FF] text-white"><Bot size={21} /></span><div><p className="font-semibold">Aether Concierge</p><p className="text-sm text-black/50">Online · replies instantly</p></div><Sparkles className="ml-auto text-[#8B5CF6]" size={19} /></div>
        <div className="space-y-4 p-5"><div className="max-w-[84%] rounded-2xl rounded-tl-sm bg-black/[0.05] p-4 text-[15px] leading-6">Hi! I’m trained on Aether’s verified content. What would you like to know?</div><div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-[#0047FF] p-4 text-[15px] leading-6 text-white">{question}</div><div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-black/[0.05] p-4 text-[15px] leading-6">{replies[question]}</div></div>
        <div className="flex gap-2 px-5 pb-4">{Object.keys(replies).map((item) => <button key={item} onClick={() => setQuestion(item)} className="rounded-full border border-black/10 px-3 py-2 text-xs font-semibold transition hover:border-[#0047FF] hover:text-[#0047FF] focus-visible:ring-2 focus-visible:ring-[#0047FF]">{item}</button>)}</div>
        <div className="m-4 flex items-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/40">Ask anything…<Send size={16} className="ml-auto text-[#0047FF]" /></div>
      </GlassCard>
    </div>
  );
}