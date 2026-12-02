"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

export default function HomeContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    website: "",
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (status !== "idle" && status !== "loading") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: "Homepage Inquiry",
          formType: "Homepage Inquiry",
          page: "/",
          message: formData.message,
          website: formData.website,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "", website: "" });
        setTimeout(() => {
          setStatus("idle");
        }, 6000);
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Message could not be sent. Please try again.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
      <input
        type="text"
        name="website"
        value={formData.website}
        onChange={(e) => handleChange("website", e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />
      {status === "error" && (
        <div className="bg-[#ffebee]/20 border border-[#ef9a9a]/40 text-[#ffcdd2] p-[12px] rounded-[3px] flex items-center gap-[10px]">
          <AlertCircle size={18} className="shrink-0 text-[#ff8a80]" />
          <p className="text-[14px]">{errorMessage || "Could not send message. Please try again."}</p>
        </div>
      )}

      <div>
        <label htmlFor="home-name" className="sr-only">Name</label>
        <input
          id="home-name"
          type="text"
          required
          placeholder="Name"
          value={formData.name}
          onChange={(e) => handleChange("name", e.target.value)}
          disabled={status === "loading"}
          className="w-full bg-transparent border-b border-[var(--line)]/30 text-[var(--paper)] py-[12px] px-[4px] focus:outline-none focus:border-[var(--primary-green)] transition-colors placeholder:text-[var(--line)]/50"
        />
      </div>

      <div>
        <label htmlFor="home-email" className="sr-only">Email</label>
        <input
          id="home-email"
          type="email"
          required
          placeholder="Email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          disabled={status === "loading"}
          className="w-full bg-transparent border-b border-[var(--line)]/30 text-[var(--paper)] py-[12px] px-[4px] focus:outline-none focus:border-[var(--primary-green)] transition-colors placeholder:text-[var(--line)]/50"
        />
      </div>

      <div>
        <label htmlFor="home-message" className="sr-only">Message</label>
        <textarea
          id="home-message"
          required
          placeholder="Message"
          rows={4}
          value={formData.message}
          onChange={(e) => handleChange("message", e.target.value)}
          disabled={status === "loading"}
          className="w-full bg-transparent border-b border-[var(--line)]/30 text-[var(--paper)] py-[12px] px-[4px] focus:outline-none focus:border-[var(--primary-green)] transition-colors placeholder:text-[var(--line)]/50 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className={`group inline-flex items-center gap-[8px] justify-center font-semibold px-[32px] py-[13px] rounded-[3px] transition-all duration-300 text-[16px] min-h-[44px] w-fit mt-[12px] ${
          status === "success"
            ? "bg-[#2e7d32] text-white hover:bg-[#1b5e20]"
            : "bg-[var(--primary-green)] text-[var(--charcoal)] hover:bg-[var(--paper)] hover:text-[var(--charcoal)]"
        } disabled:opacity-70 disabled:cursor-not-allowed`}
      >
        {status === "loading" && "Sending Message..."}
        {status === "success" && (
          <>
            <CheckCircle2 size={18} className="text-white" />
            <span>Message Sent Successfully!</span>
          </>
        )}
        {status !== "loading" && status !== "success" && (
          <>
            <span>Submit Message</span>
            <span className="relative w-[18px] h-[18px] overflow-hidden flex items-center justify-center shrink-0">
              <ArrowRight className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
              <ArrowRight className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
            </span>
          </>
        )}
      </button>
    </form>
  );
}
