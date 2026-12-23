"use client";

import { useRef, useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Title from "@/components/Title";
import {
  EDITORIAL_EASE,
  RevealText,
  VIEWPORT_ONCE,
} from "@/components/ui/text-reveal";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  "Business Website",
  "E-commerce Website",
  "Web Application",
  "Mobile Application",
  "UI/UX Design",
  "AI Solutions",
  "Website Redesign",
  "Something Else",
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = {
  services?: string;
  message?: string;
  name?: string;
  email?: string;
  consent?: string;
};

type SubmissionStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success" }
  | { state: "error"; message: string };

export function Contact() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [consent, setConsent] = useState(false);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>({ state: "idle" });
  const [channelNote, setChannelNote] = useState<string | null>(null);

  const whatsappUrl = process.env.NEXT_PUBLIC_WHATSAPP_URL;
  const bookingUrl = process.env.NEXT_PUBLIC_BOOKING_URL;

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service)
        ? prev.filter((item) => item !== service)
        : [...prev, service],
    );
    if (errors.services) {
      setErrors((prev) => ({ ...prev, services: undefined }));
    }
  };

  const validateForm = (): FieldErrors => {
    const nextErrors: FieldErrors = {};
    if (selectedServices.length === 0) {
      nextErrors.services = "Select at least one service you are interested in.";
    }
    if (message.trim().length < 10) {
      nextErrors.message =
        "Please share a few details about your project (at least 10 characters).";
    }
    if (!name.trim()) {
      nextErrors.name = "Please enter your name.";
    }
    if (!email.trim() || !EMAIL_PATTERN.test(email.trim())) {
      nextErrors.email = "Please enter a valid work email address.";
    }
    if (!consent) {
      nextErrors.consent =
        "Please confirm consent so we can respond to your inquiry.";
    }
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setStatus({ state: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          services: selectedServices,
          message: message.trim(),
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          consent,
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (!response.ok) {
        setStatus({
          state: "error",
          message:
            data.error ||
            "We could not submit your inquiry right now. Please email hello@idyntyfiers.com directly.",
        });
        return;
      }

      setStatus({ state: "success" });
      setSelectedServices([]);
      setMessage("");
      setName("");
      setEmail("");
      setCompany("");
      setConsent(false);
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error while sending your inquiry. Please email hello@idyntyfiers.com directly.",
      });
    }
  };

  const handleUnconfiguredChannel = (note: string) => {
    setChannelNote(note);
    messageRef.current?.focus();
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Project Inquiry${name.trim() ? ` from ${name.trim()}` : ""}`,
    );
    const bodyLines = [
      selectedServices.length > 0
        ? `Services: ${selectedServices.join(", ")}`
        : null,
      company.trim() ? `Company: ${company.trim()}` : null,
      message.trim() ? `\nProject Details:\n${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
    return `mailto:hello@idyntyfiers.com?subject=${subject}&body=${encodeURIComponent(bodyLines)}`;
  };

  const revealInitial = prefersReducedMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 18 };

  return (
    <section
      id="contact"
      className="w-full bg-[#080808] px-4 py-20 text-white sm:px-6 md:py-28 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Shared Editorial Section Heading */}
        <Title
          eyebrow="LET'S CONNECT"
          heading="Let's build something"
          subHeading="meaningful."
          description="Have an idea, a challenge, or a business that needs the right technology? Tell us about it. We'd love to explore how we can help."
          className="mb-12 md:mb-14"
        />

        {/* Bento Two-Column Contact Layout */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-6">
          {/* LEFT COLUMN: Direct Contact Channels + Studio Card */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.62, ease: EDITORIAL_EASE }}
            className="flex flex-col gap-5 lg:col-span-5 lg:gap-6"
          >
            {/* Direct Channels Bento Card */}
            <div className="rounded-3xl bg-[#111111] p-7 ring-1 ring-white/10 sm:p-9">
              <div className="flex items-center justify-between border-b border-[#292929] pb-4">
                <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#FF7900] uppercase">
                  DIRECT CHANNELS
                </span>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs text-zinc-500"
                >
                  01 — 03
                </span>
              </div>

              <div className="mt-2 divide-y divide-[#292929]">
                {/* 01. WhatsApp */}
                <RevealText delay={0.08} yOffset={8}>
                  {whatsappUrl ? (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between py-5 transition-colors duration-200 hover:text-[#FF7900]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#FF7900]">
                          01.
                        </span>
                        <span className="text-base font-semibold text-white transition-colors group-hover:text-[#FF7900] sm:text-lg">
                          Message us on WhatsApp
                        </span>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleUnconfiguredChannel(
                          "Direct WhatsApp number is not linked yet — share your message in the form or email hello@idyntyfiers.com.",
                        )
                      }
                      className="group flex w-full cursor-pointer items-center justify-between py-5 text-left transition-colors duration-200 hover:text-[#FF7900]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#FF7900]">
                          01.
                        </span>
                        <span className="text-base font-semibold text-white transition-colors group-hover:text-[#FF7900] sm:text-lg">
                          Message us on WhatsApp
                        </span>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </button>
                  )}
                </RevealText>

                {/* 02. Email our team */}
                <RevealText delay={0.14} yOffset={8}>
                  <a
                    href="mailto:hello@idyntyfiers.com"
                    className="group flex items-center justify-between py-5 transition-colors duration-200 hover:text-[#FF7900]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs font-semibold text-[#FF7900]">
                        02.
                      </span>
                      <div>
                        <span className="block text-base font-semibold text-white transition-colors group-hover:text-[#FF7900] sm:text-lg">
                          Email our team
                        </span>
                        <span className="mt-0.5 block font-mono text-xs text-zinc-400">
                          hello@idyntyfiers.com
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                    />
                  </a>
                </RevealText>

                {/* 03. Schedule a conversation */}
                <RevealText delay={0.2} yOffset={8}>
                  {bookingUrl ? (
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between pt-5 pb-1 transition-colors duration-200 hover:text-[#FF7900]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#FF7900]">
                          03.
                        </span>
                        <span className="text-base font-semibold text-white transition-colors group-hover:text-[#FF7900] sm:text-lg">
                          Schedule a conversation
                        </span>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </a>
                  ) : (
                    <a
                      href="mailto:hello@idyntyfiers.com?subject=Schedule%20a%20Conversation"
                      className="group flex items-center justify-between pt-5 pb-1 transition-colors duration-200 hover:text-[#FF7900]"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs font-semibold text-[#FF7900]">
                          03.
                        </span>
                        <div>
                          <span className="block text-base font-semibold text-white transition-colors group-hover:text-[#FF7900] sm:text-lg">
                            Schedule a conversation
                          </span>
                          <span className="mt-0.5 block font-mono text-xs text-zinc-400">
                            Mon – Fri · 9am – 6pm IST
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[#FF7900] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </a>
                  )}
                </RevealText>
              </div>

              {channelNote && (
                <p className="mt-5 rounded-2xl border border-white/10 bg-[#080808] px-4 py-3 text-xs leading-relaxed text-zinc-300">
                  {channelNote}
                </p>
              )}
            </div>

            {/* Companion Electric Blue Card Matching Services Palette */}
            <div className="rounded-3xl bg-[#004AE0] p-7 text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_48px_rgba(0,82,255,0.24)] sm:p-9 motion-reduce:transition-none motion-reduce:transform-none">
              <RevealText delay={0.14} yOffset={6}>
                <span className="inline-block font-mono text-xs font-semibold tracking-[0.2em] text-blue-100/80 uppercase">
                  Studio Base
                </span>
              </RevealText>
              <RevealText delay={0.2} yOffset={10}>
                <h3 className="mt-3 text-2xl leading-[1.15] font-semibold tracking-tight text-white sm:text-[28px]">
                  Bengaluru, Karnataka, India
                </h3>
              </RevealText>
              <RevealText delay={0.26} yOffset={10}>
                <p className="mt-3 text-sm leading-relaxed text-blue-50/90 sm:text-base">
                  Available Monday to Friday, 9am – 6pm IST for new product
                  discovery, engineering partnerships, and enterprise systems.
                </p>
              </RevealText>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Project Inquiry Form Container */}
          <motion.div
            initial={revealInitial}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.62,
              delay: prefersReducedMotion ? 0 : 0.12,
              ease: EDITORIAL_EASE,
            }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-3xl bg-[#111111] p-7 ring-1 ring-white/10 sm:p-9 lg:p-10"
            >
              {/* SECTION 01 — What do you need? */}
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p
                    id="contact-services-label"
                    className="text-sm font-semibold text-white sm:text-base"
                  >
                    <span className="mr-2.5 font-mono text-xs text-[#FF7900]">
                      01
                    </span>
                    What do you need?
                  </p>
                  <span className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                    Select all that apply
                  </span>
                </div>

                <div
                  role="group"
                  aria-labelledby="contact-services-label"
                  className="mt-4 flex flex-wrap gap-2.5"
                >
                  {SERVICE_OPTIONS.map((service) => {
                    const isSelected = selectedServices.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => toggleService(service)}
                        className={cn(
                          "inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] sm:text-sm motion-reduce:transition-none",
                          isSelected
                            ? "border-[#FF7900] bg-[#FF7900] text-white shadow-[0_6px_20px_rgba(255,121,0,0.28)]"
                            : "border-white/10 bg-[#080808] text-zinc-300 hover:border-white/25 hover:text-white",
                        )}
                      >
                        {isSelected && (
                          <Check aria-hidden="true" className="h-3.5 w-3.5" />
                        )}
                        <span>{service}</span>
                      </button>
                    );
                  })}
                </div>
                {errors.services && (
                  <p className="mt-2 text-xs text-red-400">{errors.services}</p>
                )}
              </div>

              {/* SECTION 02 — Tell us about your project */}
              <div className="mt-8 border-t border-[#292929] pt-8">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-white sm:text-base"
                >
                  <span className="mr-2.5 font-mono text-xs text-[#FF7900]">
                    02
                  </span>
                  Tell us about your project
                </label>

                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (errors.message) {
                      setErrors((prev) => ({ ...prev, message: undefined }));
                    }
                  }}
                  placeholder="Tell us what you're planning, what problem you're facing, or what you'd like to build..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-3.5 w-full resize-y rounded-2xl border border-white/10 bg-[#080808] px-4 py-3.5 text-sm leading-relaxed text-white transition-all duration-200 placeholder:text-zinc-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/20 focus:outline-none sm:text-[15px]"
                />
                {errors.message && (
                  <p className="mt-2 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              {/* SECTION 03 — Your Details */}
              <div className="mt-8 border-t border-[#292929] pt-8">
                <p className="text-sm font-semibold text-white sm:text-base">
                  <span className="mr-2.5 font-mono text-xs text-[#FF7900]">
                    03
                  </span>
                  Your Details
                </p>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-400"
                    >
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) {
                          setErrors((prev) => ({ ...prev, name: undefined }));
                        }
                      }}
                      placeholder="Alex Sharma"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-1.5 w-full rounded-2xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white transition-all duration-200 placeholder:text-zinc-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/20 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-400"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) {
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-1.5 w-full rounded-2xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white transition-all duration-200 placeholder:text-zinc-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/20 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="contact-company"
                    className="block text-xs font-medium text-zinc-400"
                  >
                    Company / Business Name (Optional)
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Technologies"
                    className="mt-1.5 w-full rounded-2xl border border-white/10 bg-[#080808] px-4 py-3 text-sm text-white transition-all duration-200 placeholder:text-zinc-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/20 focus:outline-none"
                  />
                </div>

                {/* Consent Checkbox */}
                <div className="mt-6">
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={consent}
                      onChange={(e) => {
                        setConsent(e.target.checked);
                        if (errors.consent) {
                          setErrors((prev) => ({ ...prev, consent: undefined }));
                        }
                      }}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-white/20 accent-[#FF7900]"
                    />
                    <span className="text-xs leading-relaxed text-zinc-400">
                      I agree to Idyntifiers storing and processing my submitted
                      details to respond to this inquiry in accordance with our
                      privacy practices.
                    </span>
                  </label>
                  {errors.consent && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.consent}
                    </p>
                  )}
                </div>
              </div>

              {/* Status Feedback (Success or Honest Error) */}
              {status.state === "success" && (
                <div
                  role="status"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-300"
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                  />
                  <div>
                    <p className="font-semibold">Inquiry received.</p>
                    <p className="mt-0.5 text-xs opacity-90">
                      Thank you for reaching out. Our team will review your
                      project details and reply shortly.
                    </p>
                  </div>
                </div>
              )}

              {status.state === "error" && (
                <div
                  role="alert"
                  className="mt-6 flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-300"
                >
                  <AlertCircle
                    aria-hidden="true"
                    className="mt-0.5 h-4 w-4 shrink-0"
                  />
                  <div className="space-y-2">
                    <p>{status.message}</p>
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold underline underline-offset-4"
                    >
                      <span>Open pre-filled email to hello@idyntyfiers.com</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {/* Submit Button */}
              <div className="mt-8">
                <button
                  type="submit"
                  disabled={status.state === "submitting"}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#FF7900] px-6 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#e56d00] hover:shadow-[0_14px_34px_rgba(255,121,0,0.28)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7900] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111] disabled:cursor-not-allowed disabled:opacity-65 disabled:hover:translate-y-0 sm:text-base motion-reduce:transition-none motion-reduce:transform-none"
                >
                  {status.state === "submitting" ? (
                    <>
                      <Loader2
                        aria-hidden="true"
                        className="h-4 w-4 animate-spin"
                      />
                      <span>Sending Inquiry...</span>
                    </>
                  ) : (
                    <>
                      <span>Let&apos;s Talk About Your Project</span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:transform-none"
                      />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
