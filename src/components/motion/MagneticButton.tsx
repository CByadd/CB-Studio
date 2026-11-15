"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  showArrow?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  showArrow = true,
  type = "button",
  disabled = false,
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current || disabled) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.28;
    const y = (clientY - (top + height / 2)) * 0.28;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const sizeStyles = {
    sm: "px-4 py-2 min-h-[40px] text-xs",
    md: "px-6 py-3 min-h-[44px] text-sm", // 44px touch target standard
    lg: "px-8 py-4 min-h-[50px] text-base",
  };

  const variantStyles = {
    primary:
      "bg-[#E53935] text-white hover:bg-[#c62828] border border-[#E53935] shadow-[0_0_20px_rgba(229,57,53,0.25)] hover:shadow-[0_0_28px_rgba(229,57,53,0.45)]",
    secondary:
      "bg-[#171717] text-[#F4F4F4] hover:bg-[#202020] border border-white/10 hover:border-white/25",
    outline:
      "bg-transparent text-[#F4F4F4] hover:text-white border border-white/20 hover:border-[#E53935]",
    ghost:
      "bg-transparent text-[#929292] hover:text-[#F4F4F4] hover:bg-white/[0.04]",
  };

  const content = (
    <motion.div
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      whileTap={{ scale: disabled ? 1 : 0.96 }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 20,
        scale: { duration: 0.15, ease: "easeOut" },
      }}
      className={`group relative inline-flex items-center justify-center font-mono font-medium tracking-wider uppercase select-none overflow-hidden transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E53935] focus-visible:ring-offset-2 focus-visible:ring-offset-[#090909] ${
        sizeStyles[size]
      } ${variantStyles[variant]} ${disabled ? "opacity-50 pointer-events-none cursor-not-allowed" : ""} ${className}`}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {showArrow && (
          <ArrowUpRight className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        )}
      </span>
      {/* Subtle hover sweep highlight */}
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover:translate-x-full transition-transform duration-700 pointer-events-none" />
    </motion.div>
  );

  if (href) {
    return (
      <Link href={href} className="inline-block focus-visible:outline-none">
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className="inline-block bg-transparent p-0 border-0 focus-visible:outline-none cursor-pointer"
    >
      {content}
    </button>
  );
}
