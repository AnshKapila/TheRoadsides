"use client";
import { useState } from "react";
import Image from "next/image";
import { Send, CheckCircle2, AlertCircle, Copy, Check, Mail } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
    website: ""
  });
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText("team@theroadsides.co.in");
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          formType: formData.subject,
          page: "/contact"
        })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "General Inquiry", message: "", website: "" });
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
    <div className="flex flex-col pt-24 min-h-screen bg-[var(--paper)]">
      {/* Page Header */}
      <section className="bg-[var(--paper)] border-b border-[var(--line)] py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="flex items-center gap-[8px] mb-[16px]">
            <span className="w-3 h-3 rounded-[3px] group bg-[var(--primary-green)]" />
            <span className="text-[var(--charcoal)] font-semibold text-[14px]">Contact Us</span>
          </div>
          <h1 className="text-[48px] font-bold tracking-[-0.01em] leading-[1.15] text-[var(--charcoal)] mb-[24px]">
            Get in Touch
          </h1>
          <p className="text-[24px] font-medium leading-[1.45] text-[var(--primary-green)] italic max-w-3xl">
            &quot;Whether you have a question, want to volunteer, or are interested in partnering with us, we&apos;d love to hear from you.&quot;
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-[64px] px-[32px]">
        <div className="container mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[48px] lg:gap-[64px] items-stretch">
            
            {/* Contact Info Card with Background Image & Overlay */}
            <div className="relative rounded-[3px] overflow-hidden border border-[var(--line)] p-[36px] lg:p-[48px] flex flex-col justify-between text-white shadow-sm min-h-[460px]">
              {/* Background Image */}
              <Image
                src="/gallery/gallery_126.jpg"
                alt="The Roadsides Team in action"
                fill
                className="object-cover"
                priority
              />
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/90 via-black/85 to-black/90 z-0" />

              <div className="relative z-10 flex flex-col gap-[36px]">
                {/* Headquarters Block */}
                <div>
                  <div className="flex items-center gap-[8px] mb-[12px]">
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--primary-green)]" />
                    <span className="text-[var(--paper)]/80 font-semibold text-[13px] uppercase tracking-wider">Base Location</span>
                  </div>
                  <h2 className="text-[28px] lg:text-[32px] font-bold text-white leading-[1.2] mb-[16px]">Headquarters</h2>
                  <p className="mb-[6px] font-semibold text-white/95 text-[17px]">The Roadsides Foundation</p>
                  <p className="mb-[4px] text-white/80 text-[15px]">Faridabad, Haryana</p>
                  <p className="text-white/80 text-[15px]">India</p>
                </div>

                {/* Direct Contact Block */}
                <div className="pt-[28px] border-t border-white/20">
                  <div className="flex items-center gap-[8px] mb-[12px]">
                    <span className="w-2.5 h-2.5 rounded-[2px] bg-[var(--brick)]" />
                    <span className="text-[var(--paper)]/80 font-semibold text-[13px] uppercase tracking-wider">Reach Out</span>
                  </div>
                  <h2 className="text-[28px] lg:text-[32px] font-bold text-white leading-[1.2] mb-[16px]">Direct Contact</h2>
                  
                  <div className="mb-[20px]">
                    <span className="font-semibold block mb-[8px] text-white/90 text-[14px]">Official Email:</span>
                    <div className="flex flex-wrap items-center gap-[10px]">
                      <a
                        href="mailto:team@theroadsides.co.in"
                        className="text-[var(--primary-green)] hover:text-white font-medium text-[16px] underline underline-offset-4 transition-colors"
                      >
                        team@theroadsides.co.in
                      </a>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-[6px] px-[10px] py-[4px] rounded-[3px] bg-white/15 hover:bg-white/25 border border-white/20 text-white text-[12px] font-medium transition-all active:scale-95"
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

                    {/* Secondary Style Button */}
                    <div className="mt-[18px]">
                      <a
                        href="mailto:team@theroadsides.co.in"
                        className="group inline-flex items-center gap-[8px] justify-center border border-white/35 bg-white/10 hover:bg-white hover:text-[var(--charcoal)] text-white font-semibold px-[20px] py-[10px] rounded-[3px] transition-all duration-300 text-[14px]"
                      >
                        <Mail size={16} />
                        <span>Email Us</span>
                      </a>
                    </div>
                  </div>

                  <p className="text-[13px] text-white/65 mt-[16px] leading-relaxed">
                    We welcome collaboration proposals, school partnership requests, volunteer queries, and media inquiries.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-[var(--paper)] border border-[var(--line)] rounded-[3px] p-[32px] lg:p-[48px] flex flex-col justify-center">
              <h2 className="text-[24px] font-bold text-[var(--charcoal)] leading-[1.2] mb-[32px]">Send us a message</h2>
              
              <form onSubmit={handleSubmit} className="flex flex-col gap-[24px]">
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
                  <div className="bg-[#ffebee] border border-[#ef9a9a] text-[#c62828] p-[16px] rounded-[3px] flex items-center gap-[12px]">
                    <AlertCircle size={20} className="shrink-0" />
                    <p className="text-[14px]">{errorMessage || "Something went wrong. Please try again or email us directly."}</p>
                  </div>
                )}

                <div>
                  <label htmlFor="name" className="block text-[14px] font-semibold text-[var(--charcoal)] mb-[8px]">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[16px] focus:outline-none focus:border-[var(--primary-green)] transition-colors"
                    placeholder="Jane Doe"
                    disabled={status === "loading"}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[14px] font-semibold text-[var(--charcoal)] mb-[8px]">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[16px] focus:outline-none focus:border-[var(--primary-green)] transition-colors"
                    placeholder="jane@example.com"
                    disabled={status === "loading"}
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-[14px] font-semibold text-[var(--charcoal)] mb-[8px]">Subject</label>
                  <select
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[16px] focus:outline-none focus:border-[var(--primary-green)] transition-colors"
                    disabled={status === "loading"}
                  >
                    <option>General Inquiry</option>
                    <option>Volunteering</option>
                    <option>Corporate Partnership</option>
                    <option>Donation</option>
                    <option>School & Bulk Book Orders</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-[14px] font-semibold text-[var(--charcoal)] mb-[8px]">Message</label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    rows={5}
                    className="w-full bg-[var(--paper)] border border-[var(--line)] rounded-[3px] px-[16px] py-[12px] text-[16px] focus:outline-none focus:border-[var(--primary-green)] transition-colors resize-y"
                    placeholder="How can we help you?"
                    disabled={status === "loading"}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className={`group inline-flex items-center gap-[8px] justify-center font-semibold px-[32px] py-[13px] rounded-[3px] transition-all duration-300 text-[16px] min-h-[44px] ${
                    status === "success"
                      ? "bg-[#2e7d32] text-white hover:bg-[#1b5e20]"
                      : "bg-[var(--primary-green)] text-[var(--charcoal)] hover:bg-[var(--charcoal)] hover:text-[var(--primary-green)]"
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
                        <Send className="absolute w-[18px] h-[18px] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-[150%]" strokeWidth={2.5} />
                        <Send className="absolute w-[18px] h-[18px] -translate-x-[150%] transition-transform duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-x-0" strokeWidth={2.5} />
                      </span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
