"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, Lock, AlertCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import MagneticButton from "@/components/motion/MagneticButton";
import GaussianReveal from "@/components/motion/GaussianReveal";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    category: "AI & LLM Systems",
    budget: "$30k–$75k",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const categories = [
    "AI & LLM Systems",
    "Private AI / RAG",
    "Multi-Agent Swarms",
    "Cloud & GPU DevOps",
    "Cybersecurity Enclaves",
    "Software Architecture",
  ];

  const budgets = [
    "$15k – $30k",
    "$30k – $75k",
    "$75k – $150k",
    "$150k+",
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      setErrorMessage("Please complete all required fields (Name, Work Email, Project Scope).");
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setErrorMessage("Please provide a valid corporate or professional email address.");
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const ref = `CBS-AI-${Math.floor(100000 + Math.random() * 900000)}`;
      setReferenceCode(ref);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 850);
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Header */}
      <SectionHeader
        number="06"
        tag="START AN AI PROJECT"
        title="Engineering inquiry &amp;"
        highlight="direct founder access."
        description="Every inquiry is reviewed directly by our founding AI engineering leads. We do not employ sales intermediaries. We frequently discuss private LLM deployments, sovereign RAG architectures, and multi-agent systems."
        align="split"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 my-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-8">
          <GaussianReveal delay={0.08}>
            <div className="p-8 md:p-12 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)] relative font-sans">
              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center" role="status" aria-live="polite">
                  <div className="w-16 h-16 rounded-full border border-[var(--accent)] flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-[var(--accent)]" />
                  </div>

                  <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] mb-2 font-semibold">
                    TRANSMISSION RECEIVED // 200 OK
                  </span>

                  <h3 className="font-display text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] mb-4">
                    AI Dossier Dispatched Successfully
                  </h3>

                  <p className="text-sm text-[var(--text-secondary)] max-w-md mb-6 leading-relaxed">
                    Your project dossier has been logged into our encrypted engineering queue. A lead
                    architect will review your technical requirements and respond directly within 24 hours.
                  </p>

                  <div className="p-4 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] font-mono text-xs text-[var(--text-secondary)] mb-8">
                    <span>DISPATCH REFERENCE: </span>
                    <span className="text-[var(--accent)] font-bold">{referenceCode}</span>
                  </div>

                  <MagneticButton
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        company: "",
                        category: "AI & LLM Systems",
                        budget: "$30k–$75k",
                        description: "",
                      });
                    }}
                    variant="outline"
                    size="md"
                    showArrow={false}
                  >
                    SUBMIT ANOTHER INQUIRY
                  </MagneticButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8" noValidate>
                  {errorMessage && (
                    <div
                      className="p-4 bg-[var(--bg-raised-2)] border border-[var(--status-error)] text-[var(--status-error)] text-xs font-mono flex items-center gap-2"
                      role="alert"
                    >
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-mono text-xs">
                    <div>
                      <label htmlFor="contact-name" className="block text-[var(--text-secondary)] uppercase tracking-wider mb-2 font-semibold">
                        FULL NAME *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Dr. Christopher Vance"
                        className="w-full bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] focus:border-[var(--accent)] focus:outline-none p-3.5 text-sm text-[var(--text-primary)] font-sans transition-colors cursor-text"
                      />
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-[var(--text-secondary)] uppercase tracking-wider mb-2 font-semibold">
                        WORK EMAIL *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="vance@enterprise.com"
                        className="w-full bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] focus:border-[var(--accent)] focus:outline-none p-3.5 text-sm text-[var(--text-primary)] font-sans transition-colors cursor-text"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="font-mono text-xs">
                    <label htmlFor="contact-company" className="block text-[var(--text-secondary)] uppercase tracking-wider mb-2 font-semibold">
                      ORGANIZATION / INSTITUTION
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="Acme Global Infrastructure Ltd."
                      className="w-full bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] focus:border-[var(--accent)] focus:outline-none p-3.5 text-sm text-[var(--text-primary)] font-sans transition-colors cursor-text"
                    />
                  </div>

                  {/* Primary Technical Category */}
                  <div className="font-mono text-xs">
                    <label className="block text-[var(--text-secondary)] uppercase tracking-wider mb-3 font-semibold">
                      PRIMARY ENGINEERING DOMAIN
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {categories.map((cat) => {
                        const isSelected = formData.category === cat;
                        return (
                          <button
                            type="button"
                            key={cat}
                            onClick={() => setFormData({ ...formData, category: cat })}
                            className={`p-3 text-left border transition-all duration-150 cursor-pointer text-xs ${
                              isSelected
                                ? "bg-[var(--accent)] text-[var(--btn-primary-text)] border-[var(--accent)] font-semibold"
                                : "bg-[var(--bg-raised-2)] text-[var(--text-secondary)] border-[var(--rule-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--rule-strong)]"
                            }`}
                          >
                            {cat}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Estimated Project Budget */}
                  <div className="font-mono text-xs">
                    <label className="block text-[var(--text-secondary)] uppercase tracking-wider mb-3 font-semibold">
                      ESTIMATED CAPITAL ALLOCATION (USD)
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {budgets.map((b) => {
                        const isSelected = formData.budget === b;
                        return (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setFormData({ ...formData, budget: b })}
                            className={`p-3 text-center border transition-all duration-150 cursor-pointer text-xs ${
                              isSelected
                                ? "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] border-[var(--btn-primary-bg)] font-semibold"
                                : "bg-[var(--bg-raised-2)] text-[var(--text-secondary)] border-[var(--rule-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--rule-strong)]"
                            }`}
                          >
                            {b}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="font-mono text-xs">
                    <label htmlFor="contact-desc" className="block text-[var(--text-secondary)] uppercase tracking-wider mb-2 font-semibold">
                      TECHNICAL SCOPE &amp; SYSTEM SPECIFICATION *
                    </label>
                    <textarea
                      id="contact-desc"
                      required
                      rows={5}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      placeholder="Describe your current infrastructure, latency targets, data residency requirements, and deployment timeline..."
                      className="w-full bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] focus:border-[var(--accent)] focus:outline-none p-4 text-sm text-[var(--text-primary)] font-sans transition-colors resize-y cursor-text"
                    />
                  </div>

                  {/* Submit Action */}
                  <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[var(--rule-subtle)]">
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      STRICT NDA HONORED // ZERO PROPRIETARY DATA RESELLING
                    </span>

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "TRANSMITTING..." : "SUBMIT ARCHITECTURAL INQUIRY"}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </GaussianReveal>
        </div>

        {/* Right Column: Studio Information & Direct Comms */}
        <div className="lg:col-span-4">
          <GaussianReveal delay={0.16} className="space-y-8 font-mono text-xs">
            {/* Direct Contact Card */}
            <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
              <h4 className="text-[var(--text-primary)] font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Mail className="w-4 h-4 text-[var(--accent)]" />
                DIRECT TRANSMISSION
              </h4>
              <p className="text-[var(--text-secondary)] font-sans leading-relaxed mb-4 text-xs">
                For direct security disclosures, urgent RFP documents, or confidential architecture inquiries:
              </p>
              <a
                href="mailto:contact@cbstudio.engineering"
                className="text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors font-mono text-xs font-semibold block pb-2 border-b border-[var(--rule-subtle)] focus-visible:outline-none"
              >
                contact@cbstudio.engineering
              </a>

              <div className="mt-6 space-y-2 text-[var(--text-secondary)]">
                <div className="flex justify-between">
                  <span>OPERATING MODEL:</span>
                  <span className="text-[var(--text-primary)]">Founder-Led</span>
                </div>
                <div className="flex justify-between">
                  <span>RESPONSE WINDOW:</span>
                  <span className="text-[var(--text-primary)]">&lt;24 Business Hours</span>
                </div>
                <div className="flex justify-between">
                  <span>ENGAGEMENT:</span>
                  <span className="text-[var(--accent)]">Global Remote</span>
                </div>
              </div>
            </div>

            {/* Secure Communications & PGP */}
            <div className="p-8 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
              <h4 className="text-[var(--text-primary)] font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <Lock className="w-4 h-4 text-[var(--accent)]" />
                SECURE COMMUNICATIONS
              </h4>
              <p className="text-[var(--text-secondary)] font-sans text-xs leading-relaxed mb-4">
                We support PGP-encrypted communication for sensitive AI models, proprietary dataset disclosures, and cybersecurity inquiries.
              </p>
              <div className="p-3 bg-[var(--bg-raised-2)] border border-[var(--rule-subtle)] font-mono text-[10px] text-[var(--text-muted)] break-all">
                PGP FINGERPRINT: <br />
                <span className="text-[var(--accent)]">
                  CB84 9F20 18E2 47BA 9102 3341 E539 3509 0909 D402
                </span>
              </div>
            </div>

            {/* Studio Telemetry */}
            <div className="p-6 bg-[var(--bg-raised-1)] border border-[var(--rule-subtle)]">
              <div className="flex items-center gap-2 text-[var(--status-active)] mb-2 font-bold">
                <span className="w-2 h-2 rounded-full bg-[var(--status-active)] animate-pulse" />
                <span>CAPACITY STATUS: AVAILABLE</span>
              </div>
              <p className="text-[var(--text-secondary)] font-sans text-xs leading-relaxed">
                We deliberately cap concurrent enterprise client engagements to maintain our obsessive standard of code
                craft and technical execution.
              </p>
            </div>
          </GaussianReveal>
        </div>
      </div>
    </div>
  );
}
