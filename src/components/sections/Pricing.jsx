import React, { useState } from "react";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import PaymentModal from "@/components/ui/PaymentModal";

const plans = [
  ["Starter", 29, "For focused websites", ["1 AI concierge", "2,000 conversations", "Core analytics"]],
  ["Scale", 79, "For growing teams", ["5 AI concierges", "10,000 conversations", "Advanced analytics", "Priority support"]],
  ["Enterprise", 199, "For complex operations", ["Unlimited concierges", "Custom volume", "SSO & audit logs", "Dedicated success"]],
];
export default function Pricing() {
  const [annual, setAnnual] = useState(true); const [selected, setSelected] = useState(null);
  return (
    <section id="pricing" className="scroll-mt-28 px-6 py-24 lg:px-12 lg:py-36"><div className="mx-auto max-w-[120rem]"><div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><SectionHeading eyebrow="Simple investment" title="Start small. Scale without friction." body="Every plan includes a 14-day trial and everything you need to launch." /><div className="inline-flex self-start rounded-full border border-black/10 bg-white p-1"><button onClick={() => setAnnual(false)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${!annual ? "bg-[#09090B] text-white" : "text-black/50"}`}>Monthly</button><button onClick={() => setAnnual(true)} className={`rounded-full px-5 py-2.5 text-sm font-semibold ${annual ? "bg-[#09090B] text-white" : "text-black/50"}`}>Annual · save 20%</button></div></div>
      <div className="mt-16 grid gap-5 lg:grid-cols-3">{plans.map(([name, price, summary, benefits], index) => <article key={name} className={`relative rounded-[2rem] border p-8 sm:p-10 ${index === 1 ? "border-[#0047FF] bg-[#09090B] text-white shadow-2xl" : "border-black/[0.08] bg-white"}`}>{index === 1 && <span className="absolute right-6 top-6 rounded-full bg-[#8B5CF6] px-3 py-1 text-xs font-bold uppercase tracking-wider">Popular</span>}<h3 className="text-xl font-bold">{name}</h3><p className={`mt-2 ${index === 1 ? "text-white/50" : "text-black/50"}`}>{summary}</p><p className="mt-10"><span className="text-5xl font-bold tracking-tight">${annual ? Math.round(price * .8) : price}</span><span className={index === 1 ? "text-white/50" : "text-black/50"}> / month</span></p><ul className="my-10 space-y-4">{benefits.map((item) => <li key={item} className="flex gap-3"><Check size={19} className="shrink-0 text-[#8B5CF6]" />{item}</li>)}</ul><button onClick={() => setSelected(name)} className={`w-full rounded-full px-6 py-3.5 font-semibold transition hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-[#0047FF] focus-visible:ring-offset-2 ${index === 1 ? "bg-[#0047FF] text-white" : "bg-black/[0.06]"}`}>Choose {name}</button></article>)}</div>
      {selected && <PaymentModal plan={selected} onClose={() => setSelected(null)} />}
    </div></section>
  );
}