"use client";

import { useRef, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";

const PROJECTS = [
  {
    number: "01",
    date: "Aug – Sep 2025",
    title: "IRFIS",
    subtitle: "Indian Railway Fitting Identification System",
    description:
      "A scalable MERN-based railway asset tracking system utilizing QR code technology. Implemented end-to-end lifecycle tracking from manufacturing to field inspection with optimized real-time data handling.",
    highlights: [
      "RESTful API design with modular OOP architecture",
      "QR code-based asset lifecycle management system",
      "Optimized MongoDB queries for real-time operations",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    github: "https://github.com/DivyanshAhuja08",
    featured: true,
  },
  {
    number: "02",
    date: "Dec 2024 – Jan 2025",
    title: "HR Management System",
    subtitle: "Full-Stack Enterprise HR Platform",
    description:
      "Full-stack HR Management System with automated payroll processing, employee record management, and leave management. Built scalable backend APIs on the MERN stack backed by PostgreSQL.",
    highlights: [
      "Automated payroll and leave management modules",
      "Scalable RESTful API architecture",
      "PostgreSQL for relational data integrity",
    ],
    stack: ["MERN Stack", "PostgreSQL", "REST API", "Node.js"],
    github: "https://github.com/DivyanshAhuja08",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    e.currentTarget.style.setProperty("--mouse-x", `${x}%`);
    e.currentTarget.style.setProperty("--mouse-y", `${y}%`);
  }, []);

  return (
    <section id="projects" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 bg-[var(--bg-alt)] relative z-10 section-fade">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># projects/</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Featured Projects
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            Things I&apos;ve built that I&apos;m proud of.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className={`spotlight-card panel-sheen card-lift flex flex-col gap-4 p-6 rounded-[1.9rem] border transition-all duration-300 group
                ${
                  project.featured
                    ? "bg-gradient-to-br from-[var(--bg-card)] to-[rgba(255,184,77,0.06)] border-[rgba(255,184,77,0.25)]"
                    : "mesh-card border-[var(--border)]"
                }`}
              onMouseMove={handleMouseMove}
            >
              {/* Card header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--indigo)] border border-[rgba(99,102,241,0.3)] px-2 py-0.5 rounded">
                    {project.number}
                  </span>
                  <div className="flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub`}
                      className="w-7 h-7 flex items-center justify-center rounded border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--indigo)] hover:border-[var(--border-hov)] transition-all"
                    >
                      <GithubIcon size={13} />
                    </a>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} Demo`}
                      className="w-7 h-7 flex items-center justify-center rounded border border-[var(--border)] text-[var(--text-muted)] hover:text-[var(--indigo)] hover:border-[var(--border-hov)] transition-all"
                    >
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
                <span className="font-mono text-[10px] text-[var(--text-dim)]">{project.date}</span>
              </div>

              {/* Title */}
              <div>
                <h3 className="font-display font-bold text-2xl text-[var(--text)] group-hover:text-[var(--indigo)] transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-[var(--indigo)] font-medium mt-0.5">{project.subtitle}</p>
              </div>

              {/* Description */}
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{project.description}</p>

              {/* Highlights */}
              <ul className="space-y-1.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2 text-xs text-[var(--text-muted)]">
                    <span className="text-[var(--cyan)] shrink-0 mt-0.5">→</span>
                    {h}
                  </li>
                ))}
              </ul>

              {/* Stack */}
              <div className="flex flex-wrap gap-1.5 mt-auto">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 py-0.5 rounded border border-[rgba(6,182,212,0.25)] text-[var(--cyan)] bg-[rgba(6,182,212,0.05)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex justify-center"
        >
          <a
            href="https://github.com/DivyanshAhuja08"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-[var(--text-muted)] border border-[var(--border-hov)] hover:text-[var(--indigo)] hover:bg-[rgba(99,102,241,0.07)] hover:-translate-y-0.5 transition-all"
          >
            <GithubIcon size={16} /> View All on GitHub →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
