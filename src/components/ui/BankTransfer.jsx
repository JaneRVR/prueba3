import React, { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function BankTransfer() {
  const [fileName, setFileName] = useState("");
  return (
    <div className="space-y-5"><div className="rounded-2xl bg-black/[0.04] p-5"><p className="text-sm font-bold uppercase tracking-wider text-black/40">Transfer details</p><dl className="mt-4 grid gap-3 text-sm"><div className="flex justify-between gap-4"><dt>Alias</dt><dd className="font-mono font-semibold">AETHER.PAYMENTS</dd></div><div className="flex justify-between gap-4"><dt>CBU</dt><dd className="font-mono font-semibold">0000003100012345678901</dd></div><div className="flex justify-between gap-4"><dt>Account</dt><dd className="font-semibold">Aether Intelligence SA</dd></div></dl></div>
      <label className="flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-black/15 p-6 text-center transition hover:border-[#0047FF] focus-within:ring-2 focus-within:ring-[#0047FF]"><UploadCloud className="text-[#0047FF]" /><span className="mt-2 font-semibold">{fileName || "Upload payment receipt"}</span><span className="mt-1 text-sm text-black/45">PDF, PNG or JPG</span><input type="file" accept=".pdf,.png,.jpg,.jpeg" className="sr-only" onChange={(event) => setFileName(event.target.files?.[0]?.name || "")} /></label>
    </div>
  );
}