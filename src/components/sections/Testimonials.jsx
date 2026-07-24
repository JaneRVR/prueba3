import React from "react";
import { Star } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const reviews = [
  ["MC", "Maya Chen", "VP Customer Experience, Northstar", "Aether feels less like software and more like our best support specialist—available in every time zone."],
  ["JL", "Jonas Lind", "Founder, Formly", "We were live before lunch. Within a week, repetitive tickets dropped and our team could focus on meaningful customer work."],
  ["AR", "Amara Reed", "Head of Growth, Meridian", "The analytics showed us the questions our pricing page never answered. That insight alone changed our conversion rate."],
];
export default function Testimonials() {
  return (
    <section className="px-6 py-24 lg:px-12 lg:py-36"><div className="mx-auto max-w-[120rem]"><SectionHeading eyebrow="Trusted conversations" title="Loved by teams who care how they sound." align="center" />
      <div className="mt-16 grid gap-5 lg:grid-cols-3">{reviews.map(([initials, name, role, quote]) => <figure key={name} className="rounded-[2rem] border border-black/[0.08] bg-white p-8 shadow-sm sm:p-10"><div className="flex gap-1 text-[#0047FF]" aria-label="5 out of 5 stars">{[0,1,2,3,4].map((n) => <Star key={n} size={17} fill="currentColor" />)}</div><blockquote className="mt-8 text-xl font-medium leading-8 tracking-tight">“{quote}”</blockquote><figcaption className="mt-10 flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-full bg-[#09090B] text-sm font-bold text-white">{initials}</span><span><strong className="block">{name}</strong><span className="text-sm text-black/50">{role}</span></span></figcaption></figure>)}</div>
    </div></section>
  );
}