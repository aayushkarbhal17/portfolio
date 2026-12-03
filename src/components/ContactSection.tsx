import React, { useState } from "react";
import { Send, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { GithubIcon, LinkedinIcon, MailCircleIcon } from "./Icons";

type SubmitStatus = "idle" | "sending" | "sent" | "error";

export const ContactSection: React.FC = () => {
  const { socials } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const socialChannels = [
    {
      label: "GitHub",
      href: socials.github,
      external: true,
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      href: socials.linkedin,
      external: true,
      icon: LinkedinIcon,
    },
    {
      label: `Email (${socials.email})`,
      href: `mailto:${socials.email}`,
      external: false,
      icon: MailCircleIcon,
    },
  ];

  const buildGmailFallbackUrl = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(socials.email)}&su=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    if (honeypot) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(socials.email)}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          _replyto: formData.email.trim(),
          _subject: `Portfolio Contact: ${formData.name.trim()}`,
          _template: "table",
          _captcha: "false",
          message: formData.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false)) {
        throw new Error(result?.message || "Unable to send message automatically.");
      }

      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => {
        setStatus("idle");
      }, 5000);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error && err.message
          ? err.message
          : "Could not deliver right now. You can send directly via Gmail below."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative flex flex-col justify-center px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-14 sm:py-20 lg:py-24 select-none border-t border-black/20"
    >
      <div className="w-full max-w-[1700px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
          {/* Left Column: Collaboration / Hiring Prompt & Horizontal Social Icons */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight mb-5 sm:mb-6">
              <span className="text-[var(--heading-color)]">Let&apos;s</span>{" "}
              <span className="text-[var(--accent-color)]">Connect</span>
            </h2>

            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--surface-color)] border border-[var(--text-color)]/15 w-fit mb-4 sm:mb-5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-color)]" />
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--heading-color)] font-bold">
                Available for 2027
              </span>
            </div>

            <h3 className="text-xl sm:text-3xl font-bold text-[var(--heading-color)] tracking-tight leading-snug mb-2.5 sm:mb-3">
              Hiring for &apos;27? Or looking to collaborate?
            </h3>

            <p className="text-sm sm:text-lg text-[var(--text-color)] max-w-xl mb-6 sm:mb-8 leading-relaxed font-normal">
              Open to 2027 engineering roles, full-stack &amp; AI/ML builds, and impactful collaborations. Reach out directly or drop a message.
            </p>

            {/* Horizontal Social Icons */}
            <div className="pt-5 sm:pt-6 border-t border-[var(--text-color)]/10">
              <span className="block font-mono text-xs uppercase tracking-widest text-[var(--muted-color)] mb-3.5 sm:mb-4 font-bold">
                Connect Directly
              </span>

              <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
                {socialChannels.map(({ label, href, external, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    aria-label={label}
                    title={label}
                    className="w-13 h-13 sm:w-16 sm:h-16 rounded-xl bg-[var(--surface-color)] border border-[var(--text-color)]/15 flex items-center justify-center text-[var(--heading-color)] transition-all duration-200 hover:bg-[var(--accent-color)] hover:text-[#0D1821] hover:border-[var(--accent-color)] hover:-translate-y-0.5 cursor-pointer"
                  >
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8" />
                  </a>
                ))}
              </div>

              <a
                href={`mailto:${socials.email}`}
                className="inline-block mt-3.5 sm:mt-4 font-mono text-xs sm:text-sm text-[var(--muted-color)] hover:text-[var(--accent-color)] transition-colors break-all sm:break-normal"
              >
                {socials.email}
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-5 sm:p-8 lg:p-10 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl space-y-4 sm:space-y-5"
            >
              {/* Name Field */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs sm:text-sm uppercase tracking-wider text-[var(--heading-color)] mb-2 font-bold"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Alex Hunter"
                  className="w-full px-4 py-3.5 bg-[var(--bg-color)] border border-[var(--text-color)]/15 rounded-lg text-base text-[var(--heading-color)] placeholder-[var(--muted-color)] focus:outline-none focus:border-[var(--accent-color)] transition-colors font-medium"
                />
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs sm:text-sm uppercase tracking-wider text-[var(--heading-color)] mb-2 font-bold"
                >
                  Email Address
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. alex@example.com"
                  className="w-full px-4 py-3.5 bg-[var(--bg-color)] border border-[var(--text-color)]/15 rounded-lg text-base text-[var(--heading-color)] placeholder-[var(--muted-color)] focus:outline-none focus:border-[var(--accent-color)] transition-colors font-medium"
                />
              </div>

              {/* Message Field */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs sm:text-sm uppercase tracking-wider text-[var(--heading-color)] mb-2 font-bold"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Tell me about your role, project, or collaboration idea..."
                  className="w-full px-4 py-3.5 bg-[var(--bg-color)] border border-[var(--text-color)]/15 rounded-lg text-base text-[var(--heading-color)] placeholder-[var(--muted-color)] focus:outline-none focus:border-[var(--accent-color)] transition-colors resize-none font-medium"
                />
              </div>

              {/* Honeypot anti-spam field */}
              <input
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              {/* Send Button & Status */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === "sending" || status === "sent"}
                  className="neo-btn w-full sm:w-auto justify-center inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 sm:py-4 bg-[var(--accent-color)] text-black font-extrabold text-base sm:text-lg cursor-pointer rounded-xs disabled:opacity-80"
                >
                  <span>
                    {status === "sending"
                      ? "Sending..."
                      : status === "sent"
                        ? "Message Sent"
                        : "Send Message"}
                  </span>
                  {status === "sending" ? (
                    <Loader2 className="w-5 h-5 stroke-[2.5] animate-spin" />
                  ) : status === "sent" ? (
                    <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <Send className="w-5 h-5 stroke-[2.5]" />
                  )}
                </button>

                {status === "sent" && (
                  <span className="text-sm sm:text-base font-mono text-[var(--accent-color)] font-bold">
                    Delivered to {socials.email}. I will reply shortly!
                  </span>
                )}

                {status === "error" && (
                  <div className="w-full flex flex-col sm:flex-row sm:items-center gap-2 text-xs sm:text-sm font-mono text-[var(--accent-color)]">
                    <span className="inline-flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </span>
                    <a
                      href={buildGmailFallbackUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline font-bold text-[var(--heading-color)] hover:text-[var(--accent-color)]"
                    >
                      Open in Gmail →
                    </a>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
