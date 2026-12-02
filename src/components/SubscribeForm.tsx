"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

interface SubscribeFormProps {
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
  sourceContext?: string;
}

export default function SubscribeForm({
  title = "Stay Connected & Volunteer",
  subtitle = "Subscribe for updates on upcoming plantation drives, civic workshops, and volunteer initiatives across Delhi NCR.",
  buttonLabel = "Join Our List",
  sourceContext = "Newsletter / Volunteer Signup",
}: SubscribeFormProps) {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          firstName: firstName.trim(),
          formType: sourceContext,
          page: typeof window !== "undefined" ? window.location.pathname : "/get-involved",
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data.success) {
        setStatus("success");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Unable to complete signup. Please verify your email and try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-[var(--paper)] border border-[var(--primary-green)]/40 rounded-[3px] p-[32px] md:p-[40px] text-center transition-all">
        <CheckCircle2 className="w-12 h-12 text-[var(--primary-green)] mx-auto mb-[16px]" />
        <h3 className="text-[24px] font-bold text-[var(--charcoal)] mb-[8px] leading-[1.3]">
          Thank you for joining!
        </h3>
        <p className="text-[16px] text-[var(--muted)] max-w-md mx-auto leading-[1.65]">
          You&apos;ve been added to our updates and volunteer list. We look forward to creating greener, safer roadsides together.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[var(--paper)] border border-[var(--line)] rounded-[3px] p-[32px] md:p-[40px]">
      {title && (
        <h3 className="text-[24px] font-bold text-[var(--charcoal)] mb-[8px] leading-[1.3]">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="text-[15px] text-[var(--muted)] mb-[24px] leading-[1.65]">
          {subtitle}
        </p>
      )}

      {status === "error" && (
        <div className="mb-[20px] bg-[#ffebee] border border-[#ef9a9a] text-[#c62828] p-[14px] rounded-[3px] flex items-center gap-[10px]">
          <AlertCircle size={18} className="shrink-0" />
          <p className="text-[14px]">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
        <input
          type="text"
          name="website"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="hidden"
        />
        <div>
          <label htmlFor="subscribe-name" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
            First Name (Optional)
          </label>
          <input
            id="subscribe-name"
            type="text"
            value={firstName}
            onChange={(e) => {
              setFirstName(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="Your name"
            disabled={status === "loading"}
            className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)] transition-colors"
          />
        </div>

        <div>
          <label htmlFor="subscribe-email" className="block text-[13px] font-semibold text-[var(--charcoal)] mb-[6px]">
            Email Address <span className="text-[var(--brick)]">*</span>
          </label>
          <input
            id="subscribe-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="you@example.com"
            disabled={status === "loading"}
            className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[15px] focus:outline-none focus:border-[var(--primary-green)] transition-colors"
          />
        </div>

        <button
          type="submit"
          disabled={status === "loading"}
          className="group inline-flex items-center gap-[8px] justify-center bg-[var(--primary-green)] text-[var(--charcoal)] font-semibold px-[28px] py-[13px] rounded-[3px] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)] transition-all duration-300 text-[15px] min-h-[44px] w-full sm:w-auto self-start disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Subscribing..." : buttonLabel}
          {status !== "loading" && (
            <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
              <Send className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
              <Send className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
            </span>
          )}
        </button>
      </form>
    </div>
  );
}
