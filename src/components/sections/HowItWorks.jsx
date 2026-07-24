import React from "react";
import { Code2, Link2, Palette, UserPlus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const steps = [
  [UserPlus, "01", "Sign up", "Create your workspace and name your first concierge."],
  [Link2, "02", "Add knowledge", "Link a website or upload the documents it should know."],
  [Palette, "03", "Make it yours", "Tune its voice, colors, greeting, icon, and behavior."],
  [Code2, "04", "Go live", "Paste one tiny script and start helping visitors instantly."],
];
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-28 px-6 py-24 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[120rem]"><SectionHeading eyebrow="Four minutes to clarity" title="From your knowledge to every customer." body="A guided setup that keeps the technical work invisible and the outcome unmistakably yours." />
        <div className="mt-16 grid gap-px overflow-hidden rounded-[2rem] border border-black/[0.08] bg-black/[0.08] md:grid-cols-2 xl:grid-cols-4">{steps.map(([Icon, number, title, body]) => <article key={number} className="group bg-[#F9FAFB] p-8 transition duration-300 hover:bg-white sm:p-10"><div className="flex items-center justify-between"><Icon className="text-[#0047FF]" /><span className="font-mono text-sm text-black/30">{number}</span></div><h3 className="mt-20 text-2xl font-bold tracking-tight">{title}</h3><p className="mt-3 leading-7 text-black/55">{body}</p></article>)}</div>
      </div>
    </section>
  );
}