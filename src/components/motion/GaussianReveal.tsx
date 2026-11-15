"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface GaussianRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  blurFrom?: number;
  scaleFrom?: number;
  yOffset?: number;
  once?: boolean;
}

export default function GaussianReveal({
  children,
  className = "",
  delay = 0,
  duration = 0.85,
  blurFrom = 24,
  scaleFrom = 1.04,
  yOffset = 14,
  once = true,
}: GaussianRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "-10% 0px -10% 0px" });

  return (
    <motion.div
      ref={ref}
      className={`relative will-change-[filter,transform,opacity] ${className}`}
      initial={{
        filter: `blur(${blurFrom}px)`,
        opacity: 0,
        scale: scaleFrom,
        y: yOffset,
      }}
      animate={
        isInView
          ? {
              filter: "blur(0px)",
              opacity: 1,
              scale: 1,
              y: 0,
            }
          : {
              filter: `blur(${blurFrom}px)`,
              opacity: 0,
              scale: scaleFrom,
              y: yOffset,
            }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1], // Swiss-style easeOutExpo
      }}
      style={{
        maskImage:
          "radial-gradient(ellipse at center, rgba(0,0,0,1) 85%, rgba(0,0,0,0.85) 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse at center, rgba(0,0,0,1) 85%, rgba(0,0,0,0.85) 100%)",
      }}
    >
      {children}
    </motion.div>
  );
}
