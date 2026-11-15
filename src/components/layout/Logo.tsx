"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({
  className = "",
  size = "md",
}: LogoProps) {
  const heights = {
    sm: 24,
    md: 32,
    lg: 40,
  };

  const h = heights[size];
  const w = Math.round(h * (1024 / 233));

  return (
    <Link
      href="/"
      className={`group flex items-center select-none ${className}`}
      aria-label="CB STUDIO — Advanced AI & Technology Engineering"
    >
      <motion.div
        className="relative flex items-center flex-shrink-0"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.15, ease: "easeOut" }}
      >
        <Image
          src="/images/cb-studio-logo.png"
          alt="CB STUDIO"
          width={w}
          height={h}
          className="h-7 sm:h-8 md:h-[32px] w-auto object-contain"
          priority
        />
      </motion.div>
    </Link>
  );
}
