"use client";

import { motion } from "framer-motion";

const TECHS = [
  "C++", "TypeScript", "Next.js", "React.js", "Node.js",
  "Express.js", "MongoDB", "PostgreSQL", "Docker", "Redis",
  "REST APIs", "DSA", "System Design", "Git", "Linux",
  "Tailwind CSS", "Framer Motion", "JWT Auth", "WebSockets", "ChampSim",
];

// Duplicate for seamless infinite scroll
const ITEMS = [...TECHS, ...TECHS];

export default function TechMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden py-4 border-y border-[var(--border)] bg-[var(--bg-soft)]"
      style={{ maskImage: "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)" }}
      aria-hidden="true"
    >
      <motion.div
        className="flex gap-6 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {ITEMS.map((tech, i) => (
          <span
            key={i}
            className="flex-shrink-0 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--text-dim)]"
          >
            <span
              className="inline-block h-1 w-1 rounded-full bg-[var(--indigo)] opacity-60"
              aria-hidden="true"
            />
            {tech}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
