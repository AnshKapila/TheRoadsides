"use client";

import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";

export default function EmailCopyRow({
  email = "team@theroadsides.co.in",
  showEmailUsButton = true,
  theme = "dark"
}: {
  email?: string;
  showEmailUsButton?: boolean;
  theme?: "dark" | "light";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const isDark = theme === "dark";

  return (
    <div className="flex flex-col gap-[12px]">
      <div className="flex flex-wrap items-center gap-[10px]">
        <a
          href={`mailto:${email}`}
          className={`font-semibold text-[16px] underline underline-offset-4 transition-colors ${
            isDark
              ? "text-[var(--primary-green)] hover:text-white"
              : "text-[var(--primary-green)] hover:text-[var(--charcoal)]"
          }`}
        >
          {email}
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-[6px] px-[10px] py-[4px] rounded-[3px] text-[12px] font-medium transition-all active:scale-95 ${
            isDark
              ? "bg-white/15 hover:bg-white/25 border border-white/20 text-white"
              : "bg-[var(--charcoal)]/5 hover:bg-[var(--charcoal)]/10 border border-[var(--line)] text-[var(--charcoal)]"
          }`}
          title="Copy email address"
          aria-label="Copy email address to clipboard"
        >
          {copied ? (
            <>
              <Check size={13} className="text-[#81c784]" />
              <span className="text-[#81c784]">Copied!</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {showEmailUsButton && (
        <div>
          <a
            href={`mailto:${email}`}
            className={`group inline-flex items-center gap-[8px] justify-center font-semibold px-[20px] py-[10px] rounded-[3px] transition-all duration-300 text-[14px] ${
              isDark
                ? "border border-white/35 bg-white/10 hover:bg-white hover:text-[var(--charcoal)] text-white"
                : "border border-[var(--charcoal)]/30 bg-transparent hover:bg-[var(--charcoal)] hover:text-white text-[var(--charcoal)]"
            }`}
          >
            <Mail size={16} />
            <span>Email Us</span>
          </a>
        </div>
      )}
    </div>
  );
}
