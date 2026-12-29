"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export default function CopyEmailCard({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      type="button"
      onClick={handleCopyEmail}
      className="relative w-full text-left flex items-center gap-3 p-2.5 sm:p-3 rounded-lg bg-[#111111] border border-[#222222] hover:border-[#568f5e]/50 transition-colors group cursor-pointer"
    >
      <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-md bg-[#1d1d1d] flex items-center justify-center text-[#568f5e] group-hover:bg-[#568f5e] group-hover:text-white transition-colors shrink-0">
        <Mail size={15} />
      </span>
      <span className="block flex-1 min-w-0">
        <span className="text-[9px] sm:text-[10px] text-gray-400 uppercase tracking-wider flex items-center justify-between">
          <span>Email (Click to copy)</span>
          <span
            aria-live="polite"
            className={`text-[#568f5e] font-bold flex items-center gap-1 text-[9px] transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}
          >
            {copied && (
              <>
                <Check size={10} /> Copied!
              </>
            )}
          </span>
        </span>
        <span className="block text-gray-200 group-hover:text-white text-xs truncate">{email}</span>
      </span>
    </button>
  );
}
