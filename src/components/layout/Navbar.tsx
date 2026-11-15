"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_ITEMS } from "@/components/data/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let rafId: number | null = null;
    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const scrolled = window.scrollY > 8;
        setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full bg-[var(--bg-nav)] backdrop-blur-md border-b border-[var(--rule-subtle)] transition-all duration-200 ${
          isScrolled ? "shadow-[var(--shadow-nav)]" : ""
        }`}
      >
        <div className="mx-auto max-w-[1440px] flex items-center justify-between px-6 md:px-12 py-3.5 sm:py-4 relative z-10">
          {/* Logo */}
          <Logo size="md" />

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 px-8 py-1 border-x border-[var(--rule-subtle)]">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative text-xs uppercase tracking-[0.08em] font-mono transition-colors duration-150 py-1.5 ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span className="text-[10px] text-[var(--accent)] mr-1.5 opacity-80 group-hover:opacity-100">
                    {item.number}
                  </span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[var(--accent)]"
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--text-primary)] text-[var(--bg-page)] hover:bg-[var(--accent)] hover:text-[var(--bg-page)] font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-150 rounded-full"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors focus-visible:outline-none min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[var(--accent)]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-[var(--bg-page)] border-b border-[var(--rule-strong)] flex flex-col justify-between pt-24 pb-12 px-8 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-[var(--rule-subtle)] border-y border-[var(--rule-subtle)]">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-between py-4 min-h-[48px]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[var(--accent)]">
                        {item.number}
                      </span>
                      <span
                        className={`font-display text-xl font-bold tracking-tight uppercase ${
                          isActive ? "text-[var(--accent)]" : "text-[var(--text-primary)]"
                        }`}
                      >
                        {item.label}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)]" />
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 flex flex-col gap-4">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 text-center bg-[var(--text-primary)] text-[var(--bg-page)] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 min-h-[48px]"
              >
                <span>LET&apos;S TALK — START AN AI PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="text-center font-mono text-[10px] text-[var(--text-secondary)] uppercase">
                CB STUDIO // SPECIFICATION ARCHIVE // 2026
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
