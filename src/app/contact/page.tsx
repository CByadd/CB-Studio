"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, ShieldCheck, Mail, Terminal, Lock, AlertCircle } from "lucide-react";
import SectionHeader from "@/components/ui/SectionHeader";
import GaussianReveal from "@/components/motion/GaussianReveal";
import MagneticButton from "@/components/motion/MagneticButton";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    category: "AI & LLM",
    budget: "$30k–$75k",
    description: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [referenceCode, setReferenceCode] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const categories = [
    "AI & LLM",
    "Cloud & DevOps",
    "Cybersecurity",
    "Software Architecture",
    "Interactive & 3D",
    "Other / Multi-Discipline",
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

    // Form validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.description.trim()) {
      setErrorMessage("Please complete all required fields (Name, Work Email, Project Scope).");
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setErrorMessage("Please provide a valid corporate or professional email address.");
      return;
    }

    setIsSubmitting(true);

    // Simulate direct dispatch
    setTimeout(() => {
      const ref = `CBS-${Math.floor(100000 + Math.random() * 900000)}`;
      setReferenceCode(ref);
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 850);
  };

  return (
    <div className="w-full pt-28 md:pt-36 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      {/* Header */}
      <SectionHeader
        number="06"
        tag="START A PROJECT"
        title="Engineering inquiry."
        highlight="Direct founder access."
        description="Every inquiry is reviewed directly by our founding engineering leads. We do not employ sales intermediaries. Expect a technical response within 24 business hours."
        align="split"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 my-12">
        {/* Left Column: Form */}
        <div className="lg:col-span-8">
          <div className="p-8 md:p-12 bg-[#111111] border border-white/10 relative font-sans">
            {isSubmitted ? (
              <div className="py-12 text-center flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-[#E53935]/10 border border-[#E53935] flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-[#E53935]" />
                </div>

                <span className="font-mono text-xs uppercase tracking-widest text-[#E53935] mb-2">
                  TRANSMISSION RECEIVED // 200 OK
                </span>

                <h3 className="font-display text-3xl font-extrabold uppercase tracking-tight text-white mb-4">
                  Inquiry Dispatched Successfully
                </h3>

                <p className="text-sm text-[#929292] max-w-md mb-6 leading-relaxed">
                  Your project dossier has been logged into our encrypted engineering queue. A lead
                  architect will review your technical requirements and respond directly.
                </p>

                <div className="p-4 bg-[#171717] border border-white/10 font-mono text-xs text-[#929292] mb-8">
                  <span>DISPATCH REFERENCE: </span>
                  <span className="text-white font-bold">{referenceCode}</span>
                </div>

                <MagneticButton
                  onClick={() => {
                    setIsSubmitted(false);
                    setFormData({
                      name: "",
                      email: "",
                      company: "",
                      category: "AI & LLM",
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
              <form onSubmit={handleSubmit} className="space-y-8">
                {errorMessage && (
                  <div className="p-4 bg-[#8D1717]/20 border border-[#E53935] flex items-center gap-3 text-xs text-white font-mono">
                    <AlertCircle className="w-4 h-4 text-[#E53935] flex-shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                {/* Name & Work Email */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Alex Mercer"
                      className="w-full bg-[#171717] border border-white/10 focus:border-[#E53935] focus:outline-none px-4 py-3 text-sm text-white font-sans transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-2">
                      WORK EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. alex@enterprise.com"
                      className="w-full bg-[#171717] border border-white/10 focus:border-[#E53935] focus:outline-none px-4 py-3 text-sm text-white font-sans transition-colors"
                    />
                  </div>
                </div>

                {/* Company Name */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-2">
                    COMPANY OR ORGANIZATION
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="e.g. Acme Technologies"
                    className="w-full bg-[#171717] border border-white/10 focus:border-[#E53935] focus:outline-none px-4 py-3 text-sm text-white font-sans transition-colors"
                  />
                </div>

                {/* Project Category Select */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-3">
                    PRIMARY DISCIPLINE *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {categories.map((cat) => {
                      const isSelected = formData.category === cat;
                      return (
                        <button
                          type="button"
                          key={cat}
                          onClick={() => setFormData({ ...formData, category: cat })}
                          className={`p-3 border font-mono text-xs text-left uppercase transition-all ${
                            isSelected
                              ? "bg-[#1f1f1f] border-[#E53935] text-white"
                              : "bg-[#171717] border-white/5 text-[#929292] hover:border-white/20"
                          }`}
                        >
                          {cat}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Budget Range */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-3">
                    ESTIMATED BUDGET SCOPE
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {budgets.map((b) => {
                      const isSelected = formData.budget === b;
                      return (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`p-3 border font-mono text-xs text-center transition-all ${
                            isSelected
                              ? "bg-[#1f1f1f] border-[#E53935] text-white"
                              : "bg-[#171717] border-white/5 text-[#929292] hover:border-white/20"
                          }`}
                        >
                          {b}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Project Description */}
                <div>
                  <label className="block font-mono text-xs uppercase tracking-wider text-[#929292] mb-2">
                    PROJECT SCOPE &amp; OBJECTIVES *
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Describe the architectural challenge, existing technical stack, timeline constraints, and what success looks like..."
                    className="w-full bg-[#171717] border border-white/10 focus:border-[#E53935] focus:outline-none p-4 text-sm text-white font-sans transition-colors resize-y"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                  <span className="font-mono text-[10px] text-[#929292]">
                    END-TO-END CONFIDENTIALITY ASSURED // STRICT NDA HONORED
                  </span>

                  <MagneticButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "TRANSMITTING..." : "SUBMIT PROJECT INQUIRY"}
                  </MagneticButton>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Right Column: Studio Information & Direct Comms */}
        <div className="lg:col-span-4 space-y-8 font-mono text-xs">
          {/* Direct Contact Card */}
          <div className="p-8 bg-[#111111] border border-white/10">
            <h4 className="text-white font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E53935]" />
              DIRECT TRANSMISSION
            </h4>
            <p className="text-[#929292] font-sans leading-relaxed mb-4 text-xs">
              For direct security disclosures, urgent RFP documents, or confidential architecture inquiries:
            </p>
            <a
              href="mailto:contact@cbstudio.engineering"
              className="text-[#F4F4F4] hover:text-[#E53935] transition-colors font-mono text-xs font-semibold block pb-2 border-b border-white/10"
            >
              contact@cbstudio.engineering
            </a>

            <div className="mt-6 space-y-2 text-[#929292]">
              <div className="flex justify-between">
                <span>OPERATING MODEL:</span>
                <span className="text-white">Founder-Led</span>
              </div>
              <div className="flex justify-between">
                <span>RESPONSE WINDOW:</span>
                <span className="text-white">&lt;24 Business Hours</span>
              </div>
              <div className="flex justify-between">
                <span>ENGAGEMENT:</span>
                <span className="text-[#E53935]">Global Remote</span>
              </div>
            </div>
          </div>

          {/* Secure Communications & PGP */}
          <div className="p-8 bg-[#111111] border border-white/10">
            <h4 className="text-white font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#E53935]" />
              SECURE COMMUNICATIONS
            </h4>
            <p className="text-[#929292] font-sans text-xs leading-relaxed mb-4">
              We support PGP-encrypted email for sensitive infrastructure and cybersecurity inquiries.
            </p>
            <div className="p-3 bg-[#0a0a0a] border border-white/5 font-mono text-[10px] text-[#929292] break-all">
              PGP FINGERPRINT: <br />
              <span className="text-[#E53935]">
                CB84 9F20 18E2 47BA 9102 3341 E539 3509 0909 D402
              </span>
            </div>
          </div>

          {/* Studio Telemetry */}
          <div className="p-6 bg-[#111111] border border-white/10">
            <div className="flex items-center gap-2 text-emerald-400 mb-2 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>CAPACITY STATUS: AVAILABLE</span>
            </div>
            <p className="text-[#929292] font-sans text-xs leading-relaxed">
              We strictly cap concurrent client engagements to maintain our obsessive standard of code
              craft and technical execution.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
