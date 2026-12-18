"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EXPERIENCES = [
  {
    role: "Research Intern",
    org: "IIT Ropar",
    date: "May 2025 – Jul 2025",
    bullets: [
      "Studied adaptive cache architectures using <strong>ChampSim</strong> simulator",
      "Analyzed <strong>CEASER, CEASER-S, and ScatterCache</strong> mechanisms",
      "Conducted performance and security analysis of cache subsystems",
      "Compared cache misses and instructions per cycle across randomized cache designs",
    ],
    tags: ["ChampSim", "C++", "Cache Architecture", "Security Analysis"],
    
  },
  {
    role: "Co-Lead (Technical Domain)",
    org: "Eloquence Consortium Club (Chandigarh University)",
    date: "Jul 2025 – Jul 2026",
    bullets: [
      "Led technical operations for <strong>20+ events</strong>",
      "Managed platform supporting <strong>5000+ users</strong>",
      "Ensured system reliability and real-time issue resolution",
      "Collaborated with cross-functional teams for scalable solutions",
    ],
    tags: ["Leadership", "System Reliability", "Team Management", "Event Tech"],
  },
  {
    role: "Class Representative",
    org: "Chandigarh University",
    date: "Semesters 3, 5 and 6",
    bullets: ["Organized student feedback sessions and coordinated course communication with faculty."],
    tags: ["Leadership", "Communication", "Coordination"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># experience.git</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Experience
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            My professional journey so far.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-8 md:pl-12">
          {/* Vertical line */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-[var(--indigo)] via-[var(--violet)] to-transparent" />

          {EXPERIENCES.map((exp, i) => (
            <motion.div
              key={exp.role + exp.org}
              initial={{ opacity: 0, x: -32 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.18, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`relative mb-10 last:mb-0 group`}
            >
              {/* Dot */}
              <div
                className="absolute -left-8 md:-left-12 top-6 w-3.5 h-3.5 rounded-full border-2 border-[var(--bg)] shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                style={{ background: "linear-gradient(135deg, var(--indigo), var(--violet))" }}
              />

              {/* Card */}
              <div
              className={`panel-sheen p-6 bg-[var(--bg-card)] border border-[var(--border)] hover:border-[var(--border-hov)] rounded-[1.75rem] transition-all duration-300 group-hover:translate-x-1`}
              >
                {/* Header */}
                <div className="flex flex-wrap justify-between items-start gap-3 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[var(--text)]">{exp.role}</h3>
                    <p className="text-sm text-[var(--indigo)] font-medium mt-0.5">{exp.org}</p>
                  </div>
                  <span className="font-mono text-[11px] text-[var(--text-dim)] border border-[var(--border)] rounded-full px-3 py-1">
                    {exp.date}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-2 mb-4">
                  {exp.bullets.map((b, j) => (
                    <li
                      key={j}
                      className="flex gap-2 text-sm text-[var(--text-muted)] leading-relaxed"
                      dangerouslySetInnerHTML={{
                        __html: `<span class="text-[var(--indigo)] shrink-0 mt-1">▸</span><span>${b}</span>`,
                      }}
                    />
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] px-2.5 py-0.5 rounded border border-[rgba(99,102,241,0.2)] text-[var(--text-dim)] bg-[rgba(99,102,241,0.05)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
