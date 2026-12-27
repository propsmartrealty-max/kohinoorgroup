"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Calendar, ShieldCheck, MessageCircle } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ARCHITECTURAL_EASE } from "./MotionPrimitives";

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      callback: (token: string) => void;
      "expired-callback"?: () => void;
      "error-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove?: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAHBLLct4Avwtkyzd";

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProject?: string;
}

export default function EnquiryModal({
  isOpen,
  onClose,
  defaultProject,
}: EnquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [visitDate, setVisitDate] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const turnstileContainer = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const project = selectedProject ?? defaultProject ?? PROJECTS[0].name;

  const renderTurnstile = useCallback(() => {
    if (!isOpen || !turnstileContainer.current || !window.turnstile) return;
    if (widgetIdRef.current !== null) return;
    widgetIdRef.current = window.turnstile.render(turnstileContainer.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: "enquiry",
      theme: "light",
      callback: (token: string) => {
        setTurnstileToken(token);
        setErrorMsg(null);
      },
      "expired-callback": () => setTurnstileToken(""),
      "error-callback": () => {
        setTurnstileToken("");
        setErrorMsg(
          "Security check could not load. Please retry or WhatsApp +91 77440 09295."
        );
      },
    });
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      if (widgetIdRef.current !== null && window.turnstile?.remove) {
        window.turnstile.remove(widgetIdRef.current);
      }
      widgetIdRef.current = null;
      return undefined;
    }
    if (!submitted) {
      renderTurnstile();
      const poll = setInterval(() => {
        if (widgetIdRef.current !== null) {
          clearInterval(poll);
          return;
        }
        renderTurnstile();
      }, 150);
      return () => clearInterval(poll);
    }
    return undefined;
  }, [isOpen, submitted, renderTurnstile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          project,
          visitDate,
          companyWebsite: honeypot,
          turnstileToken,
        }),
      });
      const data = (await res.json()) as { error?: string; referenceId?: string };
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit request. Please check your details.");
        if (widgetIdRef.current !== null && window.turnstile) {
          window.turnstile.reset(widgetIdRef.current);
          setTurnstileToken("");
        }
        return;
      }
      setReferenceId(data.referenceId || null);
      setSubmitted(true);
    } catch {
      setErrorMsg("Network error. Please try again or call +91 77440 09295.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    if (widgetIdRef.current !== null && window.turnstile?.remove) {
      window.turnstile.remove(widgetIdRef.current);
    }
    widgetIdRef.current = null;
    setTurnstileToken("");
    setSubmitted(false);
    setErrorMsg(null);
    setReferenceId(null);
    setHoneypot("");
    setName("");
    setPhone("");
    setEmail("");
    setSelectedProject(null);
    setVisitDate("");
    onClose();
  };

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={renderTurnstile}
      />
      <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
            className="relative w-full max-w-lg rounded-3xl bg-white border border-black/10 text-[#18181B] shadow-2xl overflow-hidden"
          >
        <button
          onClick={resetAndClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-black/5 hover:bg-black/10 text-[#18181B]/70 transition-colors cursor-pointer"
          aria-label="Close Enquiry Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="p-8 sm:p-10 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C8232C]/10 flex items-center justify-center text-[#C8232C]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-3xl text-[#18181B]">
              Private Visit Confirmed
            </h3>
            <p className="text-sm text-[#18181B]/70 leading-relaxed max-w-sm mx-auto">
              Thank you, <span className="font-semibold text-[#18181B]">{name}</span>.
              Our dedicated advisor for{" "}
              <span className="text-[#C8232C] font-semibold">{project}</span>{" "}
              will contact you within 30 minutes with the official cost sheet &amp;
              brochure.
            </p>
            {referenceId && (
              <p className="text-xs font-mono text-[#18181B]/60">
                Reference ID: <span className="font-semibold text-[#18181B]">{referenceId}</span>
              </p>
            )}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <a
                href={`https://wa.me/917744009295?text=${encodeURIComponent(
                  `Hi, I just submitted an enquiry (Ref: ${referenceId || "KGP"}) for ${project}. Name: ${name}, Phone: ${phone}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5d] text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={resetAndClose}
                className="px-8 py-3 rounded-xl bg-[#C8232C] hover:bg-[#A31921] text-white text-xs font-semibold uppercase tracking-widest cursor-pointer transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-7 sm:p-9 space-y-5">
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#C8232C] font-semibold">
                Kohinoor Direct Concierge
              </span>
              <h3 id="enquiry-modal-title" className="font-serif text-3xl text-[#18181B] mt-1">
                Schedule a Private Tour
              </h3>
              <p className="text-xs text-[#18181B]/60 mt-1">
                Get MahaRERA-verified floor plans, cost sheets &amp; guided site visits.
              </p>
            </div>

            <div className="space-y-3.5">
              {/* Honeypot field for anti-bot protection */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                name="companyWebsite"
              />
              <div>
                <label htmlFor="enquiry-project" className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 mb-1">
                  Select Project
                </label>
                <select
                  id="enquiry-project"
                  value={project}
                  onChange={(e) => setSelectedProject(e.target.value)}
                  className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
                >
                  {PROJECTS.map((p) => (
                    <option key={p.slug} value={p.name}>
                      {p.name} — {p.zone}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="enquiry-name" className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 mb-1">
                    Full Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Aarav Deshmukh"
                    className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-phone" className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="enquiry-email" className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 mb-1">
                    Email
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
                  />
                </div>
                <div>
                  <label htmlFor="enquiry-date" className="block text-[11px] uppercase tracking-wider text-[#18181B]/60 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-[#C8232C]" /> Preferred Date
                  </label>
                  <input
                    id="enquiry-date"
                    type="date"
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full rounded-xl bg-[#F4F1EA] border border-black/10 px-3.5 py-2.5 text-sm text-[#18181B] focus:outline-none focus:border-[#C8232C]"
                  />
                </div>
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="text-xs text-[#C8232C] font-medium bg-[#C8232C]/10 px-3 py-2 rounded-xl">
                {errorMsg}
              </p>
            )}

            <div ref={turnstileContainer} className="min-h-[65px]" />

            <button
              type="submit"
              disabled={submitting || !turnstileToken}
              className="w-full py-3.5 rounded-xl bg-[#C8232C] hover:bg-[#A31921] disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
            >
              {submitting
                ? "Submitting..."
                : !turnstileToken
                ? "Completing Security Verification..."
                : "Confirm Priority Callback"}
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-1 text-[11px] text-[#18181B]/60">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C8232C]" />
                <span>100% Zero-Spam Guarantee • Direct Desk</span>
              </span>
              <a
                href={`https://wa.me/917744009295?text=${encodeURIComponent(
                  `Hi, I would like details & pricing for ${project}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#128C7E] hover:underline"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Or WhatsApp +91 77440 09295</span>
              </a>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
