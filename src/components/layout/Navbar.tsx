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
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[#090909]/85 backdrop-blur-md border-b border-white/[0.08] py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Logo size="md" />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8 bg-[#111111]/70 border border-white/[0.08] px-6 py-2 rounded-full backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative text-xs uppercase tracking-wider font-mono transition-colors duration-200 py-1 ${
                    isActive ? "text-white" : "text-[#929292] hover:text-[#F4F4F4]"
                  }`}
                >
                  <span className="text-[10px] text-[#E53935] mr-1.5 opacity-60 group-hover:opacity-100 transition-opacity">
                    {item.number}
                  </span>
                  {item.label}

                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#E53935]"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action CTA */}
          <div className="hidden sm:flex items-center gap-4">
            <Link
              href="/contact"
              className="group relative inline-flex items-center gap-2 px-5 py-2.5 bg-[#E53935] hover:bg-[#c62828] text-white font-mono text-xs font-semibold tracking-wider uppercase transition-all duration-200 shadow-[0_0_18px_rgba(229,57,53,0.3)] hover:shadow-[0_0_24px_rgba(229,57,53,0.55)]"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#F4F4F4] hover:text-white transition-colors focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-[#E53935]" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 bg-[#090909]/98 backdrop-blur-xl flex flex-col justify-between pt-28 pb-12 px-8 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#929292] pb-2 border-b border-white/10">
                NAVIGATION MATRIX
              </div>

              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="group flex items-baseline justify-between py-2"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#E53935]">
                          {item.number}
                        </span>
                        <span
                          className={`font-display text-2xl font-bold tracking-tight uppercase ${
                            isActive ? "text-[#E53935]" : "text-white group-hover:text-[#E53935]"
                          } transition-colors`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#929292] group-hover:text-[#E53935] transition-colors" />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-8 border-t border-white/10 flex flex-col gap-4">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-4 text-center bg-[#E53935] text-white font-mono text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2"
              >
                <span>LET&apos;S TALK — START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <div className="text-center font-mono text-[10px] text-[#929292] tracking-wider uppercase">
                CB STUDIO // ADVANCED ENGINEERING // 2026
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
