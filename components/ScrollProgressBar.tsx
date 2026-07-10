"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-[999] h-[2.5px] origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, var(--indigo), var(--violet), var(--amber))",
        boxShadow: "0 0 12px rgba(99,102,241,0.6)",
      }}
    />
  );
}
