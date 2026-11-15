"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { NAV_ITEMS } from "@/components/data/navigation";

export default function Navbar() {
  const pathname = usePathname();
  // mobileMenuOpen still needs React state (renders DOM nodes conditionally)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  // logoSize: only triggers a re-render for the Logo child — isolated from morph animation
  const [logoScrolled, setLogoScrolled] = useState(false);

  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const specularRef = useRef<HTMLDivElement>(null);

  // Tracks current scroll state WITHOUT triggering React re-render
  const scrolledRef = useRef(false);
  // Animation timer ref
  const animTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  // RAF gate ref
  const rafRef = useRef<number | null>(null);

  // Apply scroll state to DOM directly — zero React re-render
  const applyScrollState = useCallback((scrolled: boolean) => {
    if (scrolled === scrolledRef.current) return;
    scrolledRef.current = scrolled;

    const header = headerRef.current;
    const inner = innerRef.current;
    const links = linksRef.current;
    const cta = ctaRef.current;
    const sheen = sheenRef.current;
    const specular = specularRef.current;

    // ── Set data-animating BEFORE changing data-scrolled so CSS transition
    //    freeze (backdrop-filter: none) is already in place when geometry changes
    if (header) {
      header.dataset.animating = "true";
    }

    // Flush paint with a micro-task boundary so the animating rule has applied
    requestAnimationFrame(() => {
      if (header) header.dataset.scrolled = String(scrolled);
      if (inner) inner.dataset.scrolled = String(scrolled);
      if (links) links.dataset.scrolled = String(scrolled);
      if (cta) cta.dataset.scrolled = String(scrolled);
      if (sheen) sheen.dataset.scrolled = String(scrolled);
      if (specular) specular.dataset.scrolled = String(scrolled);

      // Also update logo size (this ONE setState is acceptable — Logo is a
      // small isolated subtree and fires AFTER the geometry change, never
      // causing the morph frames to re-render the header layout)
      setLogoScrolled(scrolled);
    });

    // Clear animating flag after transition completes (420ms + 40ms buffer)
    if (animTimerRef.current) clearTimeout(animTimerRef.current);
    animTimerRef.current = setTimeout(() => {
      if (header) {
        header.dataset.animating = "false";
        // Single settled resize — lets WebGL canvas re-capture correct geometry
        window.dispatchEvent(new Event("resize"));
      }
    }, 460);
  }, []);

  // Scroll listener — RAF-gated, passive, no setState
  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current !== null) return; // already scheduled
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        applyScrollState(window.scrollY > 20);
      });
    };

    // Set initial state without animation
    if (headerRef.current) {
      headerRef.current.dataset.scrolled = "false";
      headerRef.current.dataset.animating = "false";
    }
    if (innerRef.current) innerRef.current.dataset.scrolled = "false";
    if (linksRef.current) linksRef.current.dataset.scrolled = "false";
    if (ctaRef.current) ctaRef.current.dataset.scrolled = "false";
    if (sheenRef.current) sheenRef.current.dataset.scrolled = "false";
    if (specularRef.current) specularRef.current.dataset.scrolled = "false";

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      if (animTimerRef.current) clearTimeout(animTimerRef.current);
    };
  }, [applyScrollState]);

  // Initialize @ybouane/liquidglass WebGL pipeline
  useEffect(() => {
    let instance: { destroy: () => void; markChanged: () => void } | null = null;
    let isDestroyed = false;

    async function initGlass() {
      if (!headerRef.current) return;
      try {
        const { LiquidGlass } = await import("@ybouane/liquidglass");
        if (isDestroyed || !headerRef.current) return;

        const parent = headerRef.current.parentElement;
        if (!parent) return;

        instance = await LiquidGlass.init({
          root: parent,
          glassElements: [headerRef.current],
          defaults: {
            blurAmount: 0.58,
            refraction: 0.38,
            chromAberration: 0.04,
            edgeHighlight: 0.18,
            specular: 0.22,
            fresnel: 0.90,
            cornerRadius: 0,
            zRadius: 26,
            opacity: 0.96,
            shadowOpacity: 0.10,
            shadowSpread: 14,
            shadowOffsetY: 2,
          },
        });

        // Restore user-select removed by lib
        parent.style.removeProperty("user-select");
        parent.style.removeProperty("-webkit-user-select");

        // Throttled markChanged — only outside morph window
        let lgRaf: number | null = null;
        const onScroll = () => {
          if (headerRef.current?.dataset.animating === "true") return;
          if (lgRaf !== null) return;
          lgRaf = requestAnimationFrame(() => {
            lgRaf = null;
            instance?.markChanged();
          });
        };
        window.addEventListener("scroll", onScroll, { passive: true });

        const origDestroy = instance.destroy.bind(instance);
        instance.destroy = () => {
          window.removeEventListener("scroll", onScroll);
          if (lgRaf !== null) cancelAnimationFrame(lgRaf);
          origDestroy();
        };
      } catch (err) {
        console.warn("LiquidGlass WebGL fallback to CSS glass:", err);
      }
    }

    initGlass();
    return () => {
      isDestroyed = true;
      instance?.destroy();
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        ref={headerRef}
        data-nav="true"
        data-scrolled="false"
        data-animating="false"
        data-config={JSON.stringify({
          blurAmount: 0.58,
          refraction: 0.38,
          chromAberration: 0.04,
          edgeHighlight: 0.18,
          specular: 0.22,
          fresnel: 0.90,
          cornerRadius: 0,
          zRadius: 26,
          opacity: 0.96,
          shadowOpacity: 0.10,
          shadowSpread: 14,
          shadowOffsetY: 2,
        })}
      >
        {/* Optical glass sheen — opacity transition only (GPU composited) */}
        <div
          ref={sheenRef}
          className="nav-glass-sheen pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
          data-scrolled="false"
          style={{ background: "var(--glass-sheen)" }}
        />
        {/* Top meniscus specular highlight */}
        <div
          ref={specularRef}
          className="nav-glass-sheen pointer-events-none absolute inset-x-0 top-0 h-[1.5px] rounded-t-[inherit]"
          data-scrolled="false"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, var(--glass-specular-top) 20%, var(--glass-specular-top) 80%, transparent 100%)",
          }}
        />

        <div
          ref={innerRef}
          className="nav-inner flex items-center justify-between relative z-10"
          data-scrolled="false"
        >
          {/* Logo */}
          <Logo size={logoScrolled ? "sm" : "md"} />

          {/* Desktop Navigation Links */}
          <nav
            ref={linksRef}
            className="nav-links hidden lg:flex items-center border-x border-[var(--rule-subtle)]"
            data-scrolled="false"
          >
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
              ref={ctaRef}
              href="/contact"
              className="nav-cta group relative inline-flex items-center gap-2 font-mono font-semibold tracking-wider uppercase bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:opacity-90"
              data-scrolled="false"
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
                className="w-full py-4 text-center bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 min-h-[48px]"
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
