"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHoveringLink, setIsHoveringLink] = useState(false);
  const [isHoveringCard, setIsHoveringCard] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth springs for outer precision ring
  const springX = useSpring(mouseX, { stiffness: 450, damping: 32 });
  const springY = useSpring(mouseY, { stiffness: 450, damping: 32 });

  useEffect(() => {
    // Detect touch device
    if (window.matchMedia("(pointer: fine)").matches) {
      setIsTouchDevice(false);
    } else {
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    // Detect interactive element hovers
    const handleElementHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("a, button, input, textarea, select, [role='button']");
      const card = target.closest("[data-cursor-interactive='true'], .hover-cursor-card");

      setIsHoveringLink(!!interactive);
      setIsHoveringCard(!!card);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseover", handleElementHover);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseover", handleElementHover);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [mouseX, mouseY, isVisible]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      {/* Center pinpoint dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-[#06B6D4] pointer-events-none z-[9999] mix-blend-screen shadow-[0_0_8px_#06B6D4]"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Outer trailing precision ring */}
      <motion.div
        className="fixed top-0 left-0 rounded-full border border-white/20 pointer-events-none z-[9998] transition-colors duration-200"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: isHoveringLink ? 48 : isHoveringCard ? 64 : 26,
          height: isHoveringLink ? 48 : isHoveringCard ? 64 : 26,
          borderColor: isHoveringLink
            ? "rgba(139, 92, 246, 0.8)"
            : isHoveringCard
            ? "rgba(6, 182, 212, 0.5)"
            : "rgba(255, 255, 255, 0.2)",
          backgroundColor: isHoveringLink
            ? "rgba(139, 92, 246, 0.10)"
            : isHoveringCard
            ? "rgba(6, 182, 212, 0.05)"
            : "transparent",
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
      />
    </>
  );
}
