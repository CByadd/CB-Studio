"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
}

export default function Logo({
  className = "",
  size = "md",
  showWordmark = true,
}: LogoProps) {
  const heights = {
    sm: "h-7",
    md: "h-9",
    lg: "h-12",
  };

  const emblemSizes = {
    sm: 24,
    md: 32,
    lg: 44,
  };

  return (
    <Link
      href="/"
      className={`group flex items-center gap-3 transition-opacity duration-200 hover:opacity-90 select-none ${className}`}
      aria-label="CB STUDIO — Advanced Technology & Engineering"
    >
      {/* Red Crowned Anchor Emblem */}
      <motion.div
        className="relative flex items-center justify-center flex-shrink-0"
        whileHover={{ scale: 1.05 }}
        transition={{ duration: 0.2 }}
      >
        <Image
          src="/images/cb-emblem.png"
          alt="CB STUDIO Emblem"
          width={emblemSizes[size]}
          height={Math.round(emblemSizes[size] * 1.5)}
          className="object-contain filter drop-shadow-[0_0_12px_rgba(229,57,53,0.35)] transition-all duration-300 group-hover:drop-shadow-[0_0_16px_rgba(229,57,53,0.65)]"
          priority
        />
      </motion.div>

      {/* Typography Wordmark */}
      {showWordmark && (
        <div className="flex flex-col">
          <span className="font-serif text-lg md:text-xl font-bold tracking-tight text-white leading-none">
            CB STUDIO
          </span>
          <span className="font-mono text-[9px] uppercase tracking-widest text-[#929292] group-hover:text-[#E53935] transition-colors duration-200 mt-1">
            ADVANCED ENGINEERING
          </span>
        </div>
      )}
    </Link>
  );
}
