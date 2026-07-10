"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Code2, BarChart2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";

const ROLES = [
  "Backend Engineer",
  "Full-Stack Developer",
  "Competitive Programmer",
  "MERN Stack Developer",
  "System Design Enthusiast",
];

const SKILL_DOMAINS = [
  {
    id: "cp",
    name: "Competitive Programming",
    value: 0.99,
    details:
      "Solved 1899 problems across LeetCode, Codeforces, and CodeChef with a strong focus on data structures, optimization, and contest strategy.",
    highlights: ["1899 Problems Solved", "Specialist Codeforces","Knight Leetcode"],
    icon: "CP",
  },
  {
    id: "backend",
    name: "Backend Engineering",
    value: 0.97,
    details:
      "Built scalable REST APIs and structured backend systems for enterprise workflows, modular MERN applications, and production-style services.",
    highlights: ["REST API Design", "Modular Architecture", "MERN Stack"],
    icon: "BE",
  },
  {
    id: "systems",
    name: "Systems & Architecture",
    value: 0.95,
    details:
      "Worked on cache security architectures in ChampSim during my IIT Ropar research internship, studying performance and side-channel resilience.",
    highlights: ["ChampSim", "Cache Security", "15% Attack Reduction"],
    icon: "SA",
  },
  {
    id: "databases",
    name: "Database Engineering",
    value: 0.95,
    details:
      "Designed relational and document models with PostgreSQL, MySQL, and MongoDB, with an emphasis on query quality and real-time data handling.",
    highlights: ["PostgreSQL", "MongoDB", "Query Optimization"],
    icon: "DB",
  },
  {
    id: "devops",
    name: "DevOps & Cloud",
    value: 0.9,
    details:
      "Experienced with Docker workflows, deployment-ready environments, and cloud fundamentals backed by an NPTEL Silver certification.",
    highlights: ["Docker", "Cloud Computing", "Automation Mindset"],
    icon: "DO",
  },
  {
    id: "leadership",
    name: "Leadership & Strategy",
    value: 0.98,
    details:
      "Led technical coordination for large student events and balanced team execution with reliability, fast debugging, and decision-making.",
    highlights: ["20+ Events", "5000+ Users", "Team Coordination"],
    icon: "LS",
  },
];

const SOCIAL_LINKS = [
  { href: "https://github.com/DivyanshAhuja08", icon: <GithubIcon size={18} />, label: "GitHub" },
  { href: "https://linkedin.com/in/divyanshahuja08", icon: <LinkedinIcon size={18} />, label: "LinkedIn" },
  { href: "https://leetcode.com/u/divyansh2005/", icon: <Code2 size={18} />, label: "LeetCode" },
  { href: "https://codeforces.com/profile/Divyansh_Ahuja_08", icon: <BarChart2 size={18} />, label: "Codeforces" },
  { href: "mailto:divyanshahuja818@gmail.com", icon: <Mail size={18} />, label: "Email" },
];

const TAGS = ["C++", "MERN Stack", "DSA", "System Design", "Docker", "PostgreSQL"];
const SIGNALS = [
  
  { label: "Research Interned", value: "IIT Ropar" },
  { label: "Focus", value: "Backend + CP" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
} as const;

function useTyped(roles: string[]) {
  const [display, setDisplay] = useState("");
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(null);

  useEffect(() => {
    const current = roles[roleIdx];
    const typing = 70;
    const deletingSpeed = 38;
    const pause = 1900;
    const restart = 350;

    if (deleting) {
      if (charIdx <= 0) {
        timerRef.current = setTimeout(() => {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }, restart);
      } else {
        timerRef.current = setTimeout(() => setCharIdx((c) => c - 1), deletingSpeed);
      }
    } else if (charIdx >= current.length) {
      timerRef.current = setTimeout(() => setDeleting(true), pause);
    } else {
      timerRef.current = setTimeout(() => setCharIdx((c) => c + 1), typing);
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDisplay(current.slice(0, charIdx));
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [charIdx, deleting, roleIdx, roles]);

  return display;
}

export default function Hero() {
  const typedRole = useTyped(ROLES);
  const [activeSkillIdx, setActiveSkillIdx] = useState(0);
  const [liveStats, setLiveStats] = useState({ solved: 1899, leetcodePeak: 1982 });

  useEffect(() => {
    fetch("/api/stats", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setLiveStats({
            solved: data.totalSolved,
            leetcodePeak: data.leetcode.max,
          });
        }
      })
      .catch((err) => console.error("Error loading live stats in Hero:", err));
  }, []);

  const activeSkill = SKILL_DOMAINS[activeSkillIdx];
  const centerX = 160;
  const centerY = 160;
  const maxR = 90;
  const hexAngles = [-90, -30, 30, 90, 150, 210].map((angle) => (angle * Math.PI) / 180);

  const concentricHexPaths = [1, 0.75, 0.5, 0.25].map((scale) => {
    return (
      hexAngles
        .map((angle, i) => {
          const x = centerX + maxR * scale * Math.cos(angle);
          const y = centerY + maxR * scale * Math.sin(angle);
          return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
        })
        .join(" ") + " Z"
    );
  });

  const statsPolygonPoints = SKILL_DOMAINS.map((skill, i) => {
    const r = maxR * skill.value;
    const x = centerX + r * Math.cos(hexAngles[i]);
    const y = centerY + r * Math.sin(hexAngles[i]);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");

  return (
    <section id="hero" className="section-shell relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-4 sm:px-6 pb-20 pt-28 sm:pt-32">
      <div className="ambient-orbit left-[8%] top-[18%] hidden h-44 w-44 lg:block" />
      <div className="ambient-orbit bottom-[18%] right-[6%] hidden h-64 w-64 lg:block" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_80%_60%_at_50%_24%,rgba(255,184,77,0.12),transparent_40%),radial-gradient(ellipse_65%_46%_at_70%_34%,rgba(91,124,255,0.18),transparent_55%)]" />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-6">
          <motion.div variants={itemVariants} className="eyebrow w-fit">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.24em]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--green)] shadow-[0_0_6px_var(--green)]" />
              Open to internships and full-time roles
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-start gap-4 sm:gap-5">
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--bg-card)] shadow-[0_18px_34px_rgba(0,0,0,0.22)] sm:h-24 sm:w-24 md:h-28 md:w-28">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/avatar.jpg" alt="Divyansh Ahuja" className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 avatar-ring" />
            </div>
            <div className="space-y-2 sm:space-y-3">
              <div className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[var(--text-dim)]">
                Software Engineer 
              </div>
              <div className="flex flex-wrap gap-2">
                {SIGNALS.map((signal) => (
                  <div
                    key={signal.label}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 shadow-sm"
                  >
                    <div className="font-mono text-[9px] uppercase tracking-[0.22em] text-[var(--text-dim)]">
                      {signal.label}
                    </div>
                    <div className="text-sm font-semibold text-[var(--text)]">{signal.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold leading-[1.02] tracking-tight"
            style={{ fontSize: "clamp(3rem,6vw,5.4rem)" }}
          >
            Building systems
            <br />
            with <span className="gradient-text">algorithmic clarity</span>
            <br />
            and product instinct.
          </motion.h1>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 font-mono text-base text-[var(--text-muted)] md:text-lg">
            <span className="text-[var(--amber)]">[</span>
            <span className="text-[var(--text)]">Divyansh Ahuja</span>
            <span className="text-[var(--text-dim)]">/</span>
            <span>{typedRole}</span>
            <span className="animate-[blink_1s_step-end_infinite] text-[var(--amber)]">|</span>
            <span className="text-[var(--amber)]">]</span>
          </motion.div>

          <motion.p variants={itemVariants} className="max-w-[630px] text-[1.02rem] leading-relaxed text-[var(--text-muted)]">
            I&apos;m <strong className="text-[var(--text)]">Divyansh Ahuja</strong>, a backend-focused full-stack engineer and competitive programmer who enjoys turning rigorous problem solving into polished, production-ready software. I&apos;ve solved <strong className="text-[var(--text)]">{liveStats.solved} problems</strong>, reached a LeetCode peak of <strong className="text-[var(--text)]">{liveStats.leetcodePeak}</strong>, and worked on secure systems research at <strong className="text-[var(--text)]">IIT Ropar</strong>.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-2 sm:gap-3">
            <a
              href="#projects"
              className="btn-glow inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--amber),#ff8c5a)] px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-[#20160a] transition-all duration-200 hover:-translate-y-1"
            >
              Explore Projects
            </a>
            <a
              href="mailto:divyanshahuja818@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-[var(--text)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--amber)] hover:bg-[rgba(255,184,77,0.08)]"
            >
              Get in Touch
            </a>
            <a
              href="#experience"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-transparent px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-[var(--text-muted)] transition-all duration-200 hover:border-[var(--indigo)] hover:text-[var(--text)]"
            >
              View Experience
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
            {TAGS.map((tag) => (
              <span
                key={tag}
              className="tech-tag cursor-default rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 font-mono text-[11px] text-[var(--text-dim)] transition-all hover:border-[var(--amber)] hover:text-[var(--amber)] shadow-sm"
              >
                {tag}
              </span>
            ))}
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[var(--amber)] hover:bg-[rgba(255,184,77,0.08)] hover:text-[var(--amber)]"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative hidden lg:block">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="panel-sheen mesh-card relative rounded-[2rem] border border-[var(--glass-border)] p-6 shadow-[0_26px_64px_rgba(0,0,0,0.22)] transition-all duration-300 hover:border-[rgba(255,184,77,0.22)]"
          >
            <div className="mb-6 flex items-center justify-between border-b border-[var(--glass-border)] pb-3">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--amber)]">
                  Capability Atlas
                </div>
                <h3 className="font-display text-lg font-bold text-[var(--text)]">Core Capability Mapping</h3>
              </div>
              <div className="rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)]">
                Live Profile
              </div>
            </div>

            <div className="mb-6 flex justify-center">
              <svg width="320" height="320" className="cursor-pointer select-none overflow-visible">
                {concentricHexPaths.map((path, idx) => (
                  <path
                    key={idx}
                    d={path}
                    fill="none"
                    style={{ stroke: "var(--svg-grid-line)", strokeWidth: 1.2 }}
                  />
                ))}

                {hexAngles.map((angle, idx) => {
                  const targetX = centerX + maxR * Math.cos(angle);
                  const targetY = centerY + maxR * Math.sin(angle);
                  return (
                    <line
                      key={idx}
                      x1={centerX}
                      y1={centerY}
                      x2={targetX}
                      y2={targetY}
                      style={{ stroke: "var(--svg-grid-line)", strokeWidth: 1 }}
                    />
                  );
                })}

                <polygon
                  points={statsPolygonPoints}
                  fill="rgba(91,124,255,0.14)"
                  stroke="rgba(255,184,77,0.72)"
                  strokeWidth="2.5"
                  className="transition-all duration-500"
                />

                {SKILL_DOMAINS.map((skill, idx) => {
                  const r = maxR * skill.value;
                  const x = centerX + r * Math.cos(hexAngles[idx]);
                  const y = centerY + r * Math.sin(hexAngles[idx]);
                  const labelOffset = 22;
                  const labelX = centerX + (maxR + labelOffset) * Math.cos(hexAngles[idx]);
                  const labelY = centerY + (maxR + labelOffset) * Math.sin(hexAngles[idx]);
                  const isSelected = activeSkillIdx === idx;

                  return (
                    <g key={skill.id} onMouseEnter={() => setActiveSkillIdx(idx)} onClick={() => setActiveSkillIdx(idx)}>
                      <circle cx={x} cy={y} r="14" fill="transparent" className="cursor-pointer" />
                      <circle
                        cx={x}
                        cy={y}
                        r={isSelected ? "6" : "4"}
                        fill={isSelected ? "var(--amber)" : "var(--indigo)"}
                        className="transition-all duration-300"
                        style={{ filter: isSelected ? "drop-shadow(0 0 6px var(--amber))" : "none" }}
                      />
                      <text
                        x={labelX}
                        y={labelY}
                        fill={isSelected ? "var(--text)" : "var(--text-muted)"}
                        textAnchor="middle"
                        dominantBaseline="middle"
                        className="font-mono text-[9px] font-bold tracking-wider uppercase transition-colors duration-200"
                      >
                        {skill.id}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="min-h-[130px] rounded-[1.5rem] border border-[var(--glass-border)] bg-[var(--skill-details-bg)] p-4">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSkill.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <span className="rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-2 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--amber)]">
                      {activeSkill.icon}
                    </span>
                    <h4 className="font-display text-sm font-bold text-[var(--text)]">{activeSkill.name}</h4>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-muted)]">{activeSkill.details}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeSkill.highlights.map((highlight) => (
                      <span
                        key={highlight}
                        className="rounded-full border border-[var(--border)] bg-[var(--bg-soft)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-dim)]"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--text-dim)] transition-colors hover:text-[var(--amber)]"
        aria-label="Scroll to About section"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </motion.a>

      <style>{`
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0; } }
      `}</style>
    </section>
  );
}
