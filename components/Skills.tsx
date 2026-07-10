"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code2, Server, Database, Wrench, Bot, BookOpen } from "lucide-react";

const CATEGORIES = [
  {
    icon: <Code2 size={15} />,
    title: "Languages",
    primary: ["C++", "JavaScript", "Python"],
    secondary: ["C", "Java", "SQL", "HTML5", "CSS3"],
  },
  {
    icon: <Server size={15} />,
    title: "Frameworks & Libraries",
    primary: ["React.js", "Node.js", "Express.js"],
    secondary: ["Tailwind CSS", "Spring Boot"],
  },
  {
    icon: <Database size={15} />,
    title: "Databases",
    primary: ["MongoDB", "PostgreSQL"],
    secondary: ["MySQL", "Redis", "Elasticsearch"],
  },
  {
    icon: <Wrench size={15} />,
    title: "Developer Tools",
    primary: ["Git & GitHub", "Docker"],
    secondary: ["GitHub Actions", "Vercel", "Postman"],
  },
  {
    icon: <Bot size={15} />,
    title: "AI & Emerging Tech",
    primary: ["Prompt Engineering"],
    secondary: ["OpenAI API", "GitHub Copilot", "ChatGPT"],
  },
  {
    icon: <BookOpen size={15} />,
    title: "Core CS Concepts",
    primary: ["Data Structures & Algorithms", "System Design"],
    secondary: ["DBMS", "Operating Systems", "Computer Networks", "Distributed Systems", "Cloud Computing"],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-alt)] relative z-10 section-fade">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># skills.json</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Technical Skills
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            My technology stack and the tools I work with daily.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CATEGORIES.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="card-lift panel-sheen p-5 mesh-card border border-[var(--border)] rounded-[1.75rem] group"
            >
              {/* Category title */}
              <div className="flex items-center gap-2 mb-4 text-[var(--indigo)] text-xs font-semibold uppercase tracking-widest">
                {cat.icon}
                {cat.title}
              </div>

              {/* Pills */}
              <div className="flex flex-wrap gap-2">
                {cat.primary.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] px-2.5 py-1 rounded border border-[rgba(99,102,241,0.3)] bg-[rgba(99,102,241,0.08)] text-[var(--indigo)] font-medium hover:bg-[rgba(99,102,241,0.18)] transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
                {cat.secondary.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] px-2.5 py-1 rounded border border-[var(--border)] bg-[rgba(99,102,241,0.03)] text-[var(--text-muted)] hover:border-[var(--border-hov)] hover:text-[var(--text)] transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
