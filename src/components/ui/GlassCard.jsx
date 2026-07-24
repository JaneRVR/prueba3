import React from "react";

export default function GlassCard({ children, className = "" }) {
  return (
    <div className={`rounded-[2rem] border border-black/[0.08] bg-white/70 shadow-[0_24px_80px_rgba(9,9,11,0.07)] backdrop-blur-xl ${className}`}>
      {children}
    </div>
  );
}