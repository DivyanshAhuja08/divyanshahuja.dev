"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/* ── Animated counter ── */
function Counter({ target, suffix = "", decimals = 0 }: { target: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView || !ref.current) return;
    const duration = 1400;
    const start    = performance.now();

    const frame = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const val = ease * target;
      if (ref.current) ref.current.textContent = val.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }, [inView, target, suffix, decimals]);

  return <span ref={ref}>0{suffix}</span>;
}

const fadeUp = {
  hidden:  { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
} as const;

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const [liveStats, setLiveStats] = useState({ solved: 0, leetcodePeak: 0, isLoading: true });

  useEffect(() => {
    fetch("/api/stats", { cache: "no-store" })
      .then((res) => res.json())
      .then((data) => {
        if (data && !data.error) {
          setLiveStats({
            solved: data.totalSolved,
            leetcodePeak: data.leetcode.max,
            isLoading: false,
          });
        } else {
          setLiveStats({ solved: 1899, leetcodePeak: 1982, isLoading: false });
        }
      })
      .catch(() => setLiveStats({ solved: 1899, leetcodePeak: 1982, isLoading: false }));
  }, []);

  const dynamicStats = [
    { value: liveStats.solved, suffix: "", label: "Coding Problems Solved",   sub: "LeetCode · CF · CodeChef", decimals: 0 },
    { value: liveStats.leetcodePeak, suffix: "", label: "LeetCode Peak Rating",     sub: "⚔️ Knight Badge",           decimals: 0 },
    { value: 8.6,  suffix: "/10", label: "CGPA",                   sub: "Chandigarh University",    decimals: 1 },
  ];

  return (
    <section id="about" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={fadeUp}
          custom={0}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># about.md</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            About Me
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            A passionate engineer who loves building things that scale.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* ── Left: Bio ── */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            custom={1}
            className="flex flex-col gap-5"
          >
            <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
              <p>
                I&apos;m <strong className="text-[var(--text)]">Divyansh Ahuja</strong>, a Computer
                Science student at <strong className="text-[var(--text)]">Chandigarh University</strong>{" "}
                with a CGPA of <strong className="text-[var(--text)]">8.6</strong>. I&apos;m deeply
                passionate about backend engineering, full-stack development, and building software
                solutions that scale.
              </p>
              <p>
                My journey spans{" "}
                <strong className="text-[var(--text)]">
                  {liveStats.isLoading ? "1900+" : `${liveStats.solved} coding problems`}
                </strong>,
                a{" "}
                <strong className="text-[var(--text)]">Research Internship at IIT Ropar</strong> where
                I worked on cache security architectures, and real-world MERN stack projects that handle
                enterprise-scale data.
              </p>
              <p>
                I thrive at the intersection of{" "}
                <strong className="text-[var(--text)]">competitive programming</strong> and{" "}
                <strong className="text-[var(--text)]">practical software engineering</strong> — bringing
                algorithmic thinking to every system I design.
              </p>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 gap-3 mt-2">
              {[
                { label: "📍 Location", value: "Chandigarh, India" },
                { label: "🎓 Education", value: "B.E. CSE @ CU (8.6 CGPA)" },
                { label: "📧 Email", value: "divyanshahuja818@gmail.com" },
                { label: "💼 Status", value: "Open to Work", green: true },
              ].map((info) => (
                <div
                  key={info.label}
                  className="card-lift panel-sheen p-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl"
                >
                  <div className="text-[10px] text-[var(--text-dim)] mb-1">{info.label}</div>
                  <div
                    className={`text-sm font-medium ${
                      info.green ? "text-[var(--green)]" : "text-[var(--text)]"
                    }`}
                  >
                    {info.value}
                  </div>
                </div>
              ))}
            </div>

            <a
              href="mailto:divyanshahuja818@gmail.com"
              className="inline-flex w-fit items-center gap-2 mt-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[var(--indigo)] to-[var(--violet)] hover:opacity-90 hover:-translate-y-0.5 transition-all shadow-[0_4px_20px_rgba(99,102,241,0.3)]"
            >
              Contact Me
            </a>
          </motion.div>

          {/* ── Right: Stats ── */}
          <motion.div
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            variants={fadeUp}
            custom={2}
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {dynamicStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={inView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="card-lift panel-sheen p-5 mesh-card border border-[var(--border)] rounded-[1.75rem] text-center"
                >
                  <div className="font-display font-extrabold text-3xl gradient-text mb-1">
                    <Counter target={stat.value} suffix={stat.suffix} decimals={stat.decimals} />
                  </div>
                  <div className="text-sm font-semibold text-[var(--text)] mb-0.5">{stat.label}</div>
                  <div className="text-[11px] text-[var(--text-dim)]">{stat.sub}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
