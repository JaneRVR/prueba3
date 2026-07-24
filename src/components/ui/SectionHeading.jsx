import React from "react";

export default function SectionHeading({ eyebrow, title, body, align = "left" }) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="mb-5 text-sm font-bold uppercase tracking-[0.2em] text-[#0047FF]">{eyebrow}</p>
      <h2 className="text-balance font-display text-4xl font-bold leading-[0.98] tracking-[-0.045em] text-[#09090B] sm:text-6xl">{title}</h2>
      {body && <p className="mt-6 text-lg leading-8 text-black/60">{body}</p>}
    </div>
  );
}