"use client";

import { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function SceneBackdrop() {
  // Motion values for smooth cursor tracking with spring physics
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics configuration
  const springConfig = { damping: 50, stiffness: 260, mass: 0.5 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Only track cursor movement if the user has a pointer device (not mobile touch)
    const mediaQuery = window.matchMedia("(pointer: fine)");
    if (!mediaQuery.matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Dark layer */}
      <div className="scene-layer scene-layer-dark" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.03),transparent_36%)]" />
        <motion.div
          className="absolute left-[-12rem] top-[6rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(229,166,94,0.18),transparent_62%)] blur-3xl"
          animate={{ x: [0, 40, -10, 0], y: [0, 30, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-8rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.12),transparent_60%)] blur-3xl"
          animate={{ x: [0, -30, 20, 0], y: [0, -20, 15, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(107,114,255,0.16),transparent_60%)] blur-3xl"
          animate={{ x: [0, 18, -22, 0], y: [0, -24, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Interactive Mouse Glow Orb (Dark Mode - Indigo) */}
        <motion.div
          className="absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.08),transparent_70%)] blur-3xl"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            left: 0,
            top: 0,
          }}
        />
      </div>

      {/* Light layer */}
      <div className="scene-layer scene-layer-light" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(91,124,255,0.07),transparent_36%)]" />
        <motion.div
          className="absolute left-[-12rem] top-[6rem] h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(183,121,31,0.22),transparent_62%)] blur-3xl"
          animate={{ x: [0, 40, -10, 0], y: [0, 30, 10, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-[-8rem] top-[18rem] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(34,197,94,0.16),transparent_60%)] blur-3xl"
          animate={{ x: [0, -30, 20, 0], y: [0, -20, 15, 0] }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-[-10rem] left-1/3 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.20),transparent_60%)] blur-3xl"
          animate={{ x: [0, 18, -22, 0], y: [0, -24, 18, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
        {/* Interactive Mouse Glow Orb (Light Mode - Gold/Amber) */}
        <motion.div
          className="absolute h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(255,184,77,0.06),transparent_70%)] blur-3xl"
          style={{
            x: smoothX,
            y: smoothY,
            translateX: "-50%",
            translateY: "-50%",
            left: 0,
            top: 0,
          }}
        />
      </div>
    </div>
  );
}
