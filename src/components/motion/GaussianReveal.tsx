"use client";

import React, { useRef, useState, useEffect } from "react";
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
  duration = 0.45,
  blurFrom = 0,
  scaleFrom = 1.01,
  yOffset = 8,
  once = true,
}: GaussianRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once });
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setIsReady(true);
      }
    }
  }, []);

  const shouldAnimate = isInView || isReady;

  return (
    <motion.div
      ref={ref}
      className={`relative will-change-[transform,opacity] ${className}`}
      initial={{
        opacity: 0,
        scale: scaleFrom,
        y: yOffset,
      }}
      animate={
        shouldAnimate
          ? {
              opacity: 1,
              scale: 1,
              y: 0,
            }
          : {
              opacity: 0,
              scale: scaleFrom,
              y: yOffset,
            }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
