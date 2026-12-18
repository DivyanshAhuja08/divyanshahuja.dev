"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EDUCATION = [
  {
    icon: "🎓",
    degree: "Bachelor of Engineering (B.E.)",
    major: "Computer Science & Engineering | Aug 2023 - May 2027 | Final year",
    school: "Chandigarh University",
    score: "CGPA: 8.6",
    courses: ["DSA", "OOP", "Computer Architecture", "DBMS", "OS", "CN", "Cloud Computing", "System Design", "Distributed Systems", "Software Engineering"],
  },
  {
    icon: "📚",
    degree: "Class XII",
    major: "Science Stream | Mar 2022 - Mar 2023",
    school: "Indus Public School, Jind, Haryana",
    score: "Percentage: 93.4%",
    courses: [],
  },
  {
    icon: "X",
    degree: "Class X",
    major: "Secondary education",
    school: "The Lord Shiva Model School, Jind, Haryana",
    score: "",
    courses: [],
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-alt)] relative z-10 section-fade">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># education.log</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Education
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {EDUCATION.map((edu, i) => (
            <motion.div
              key={edu.school}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="card-lift panel-sheen flex gap-3 p-4 xl:p-6 mesh-card border border-[var(--border)] rounded-[1.75rem] sm:max-lg:first:col-span-2"
            >
              <span className="text-4xl shrink-0">{edu.icon}</span>
              <div>
                <div className="font-bold text-[var(--text)] mb-0.5">{edu.degree}</div>
                <div className="text-sm text-[var(--indigo)] font-medium mb-1">{edu.major}</div>
                <div className="text-sm text-[var(--text-muted)] mb-3">{edu.school}</div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[rgba(34,197,94,0.08)] border border-[rgba(34,197,94,0.2)] text-[var(--green)] text-xs font-semibold mb-4">
                  {edu.score}
                </div>
                {edu.courses.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {edu.courses.map((c) => (
                      <span
                        key={c}
                        className="text-[10px] px-2 py-0.5 rounded border border-[var(--border)] text-[var(--text-dim)]"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
