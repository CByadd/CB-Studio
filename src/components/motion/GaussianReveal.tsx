"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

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
  duration = 0.55,
  blurFrom = 14,
  scaleFrom = 1,
  yOffset = 16,
  once = true,
}: GaussianRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, margin: "0px 0px -40px 0px" });
  const shouldReduceMotion = useReducedMotion();

  const targetBlur = shouldReduceMotion ? 0 : blurFrom;
  const targetY = shouldReduceMotion ? 0 : yOffset;
  const targetScale = shouldReduceMotion ? 1 : scaleFrom;

  return (
    <motion.div
      ref={ref}
      className={`relative will-change-[transform,opacity,filter] ${className}`}
      initial={{
        opacity: 0,
        scale: targetScale,
        y: targetY,
        filter: `blur(${targetBlur}px)`,
      }}
      animate={
        isInView
          ? {
              opacity: 1,
              scale: 1,
              y: 0,
              filter: "blur(0px)",
              transitionEnd: {
                filter: "none",
              },
            }
          : {
              opacity: 0,
              scale: targetScale,
              y: targetY,
              filter: `blur(${targetBlur}px)`,
            }
      }
      transition={{
        duration: shouldReduceMotion ? 0.01 : duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
