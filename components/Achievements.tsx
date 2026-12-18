"use client";

import { getStats } from "@/lib/stats";
import { useRef, useState, useEffect, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { ExternalLink, Calendar, Flame, Check } from "lucide-react";
import { CODOLIO_HEATMAP_DATA } from "@/lib/codolio_heatmap_data";



const ACHIEVEMENTS = [
  {
    icon: "🥇",
    title: "1st Position",
    org: "Coding Competition 2.0",
    detail: "Chandigarh University, 2024",
    cert: "https://drive.google.com/file/d/1xId6adIDy3-ogXmuO4fXGIOnk_tr0wkM/view?usp=sharing",
    style: "from-[rgba(234,179,8,0.08)] to-[rgba(217,119,6,0.04)] border-[rgba(234,179,8,0.22)]",
  },
  {
    icon: "🥈",
    title: "2nd Position",
    org: "AlgoArena 2.0",
    detail: "Droidlinx, Chandigarh University",
    cert: "https://drive.google.com/file/d/1zMfCbxmvEWQKDk8GSXrNYTifPVPwxMwv/view?usp=sharing",
    style: "from-[rgba(148,163,184,0.08)] to-[rgba(100,116,139,0.04)] border-[rgba(148,163,184,0.22)]",
  },
  {
    icon: "🚀",
    title: "National Semi-Finalist",
    org: "Flipkart GRID",
    detail: "National-level Hackathon",
    cert: "https://drive.google.com/file/d/15PpRki3B39R_UoawGIaWAoGzJ43o-lXe/view?usp=sharing",
    style: "from-[rgba(99,102,241,0.1)] to-[rgba(139,92,246,0.05)] border-[rgba(99,102,241,0.28)]",
  },
  ...[
    ["2nd Position", "Real Life Problem Coding Competition"],
    ["2nd Position", "Chandigarh University Hackathon"],
    ["3rd Position", "Joy of Coding Competition"],
    ["University Selection", "Smart India Hackathon"],
  ].map(([title, org]) => ({
    title, org, detail: org === "Smart India Hackathon" ? "Ministry of Railways problem statement" : "",
    icon: "#", cert: null, style: "border-[var(--border)]",
  })),
];

const CERTS = [
  {
    icon: "🏅",
    name: "NPTEL Cloud Computing",
    badge: "IIT Kharagpur / Silver Certificate",
    link: "https://drive.google.com/file/d/1zdcdAA1CoxWzkaekBKD9zTWXOQjfR5X_/view?usp=sharing",
  },
  {
    icon: "🏅",
    name: "Database and SQL",
    badge: "Infosys Springboard",
    link: "https://drive.google.com/file/d/1zrp6FXyBtRCRQuI9mWSPF_FMkvb-J85-/view?usp=sharing",
  },
  {
    icon: "🏅",
    name: "Web Development Bootcamp",
    badge: "Udemy",
    link: null,
  },
  {
    icon: "🎓",
    name: "Class Representative",
    badge: "Semesters 3, 5, 6",
    link: "https://drive.google.com/file/d/1M9B2Y2eiH62R0opPdUWfvxU_iD4t-F0Q/view?usp=sharing",
  },
];

/* ── Heatmap deterministic cell generator to avoid hydration mismatch ── */
const DAYS = 7;
const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function Achievements() {
  const ref = useRef(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [hoveredCell, setHoveredCell] = useState<{ count: number; date: Date } | null>(null);

  const [statsData, setStatsData] = useState({
    current: [] as (number | null)[],
    leetcodeMax: "—",
    leetcodeSolved: "—",
    cfMax: "—",
    cfSolved: "—",
    ccMax: "—",
    ccSolved: "—",
    solved: "—",
    activeDays: "—",
    maxStreak: 0,
    consistencyRate: 0,
    heatmap: [] as number[],
    activeYears: [2024, 2025, 2026] as number[],
    monthlyActivity: {} as Record<string, number>,
    isLoading: true,
  });

  useEffect(() => {
    getStats()
      .then((data) => {

         setStatsData({
           current: [data.leetcode.current, data.codeforces.current, data.codechef.current],
           leetcodeMax: String(data.leetcode.max),
           leetcodeSolved: String(data.leetcode.solved),
           cfMax: String(data.codeforces.max),
           cfSolved: String(data.codeforces.solved),
           ccMax: String(data.codechef.max),
           ccSolved: String(data.codechef.solved),
           solved: String(data.totalSolved),
           activeDays: String(data.activeDays),
           maxStreak: data.maxStreak,
           consistencyRate: data.consistencyRate,
           heatmap: data.heatmap,
           activeYears: data.activeYears || [2024, 2025, 2026],
           monthlyActivity: data.monthlyActivity || {},
           isLoading: false,
         });
      })
      .catch((err) => {
        console.error("[Stats] Network error loading live stats:", err);
        setStatsData((prev) => ({ ...prev, solved: "2037", activeDays: "736", leetcodeMax: "1982", leetcodeSolved: "1176", cfMax: "1445", cfSolved: "244", ccMax: "1485", ccSolved: "40", maxStreak: 154, consistencyRate: 90, isLoading: false }));
      });
  }, []);

  useEffect(() => {
    if (!statsData.isLoading && scrollContainerRef.current) {
      scrollContainerRef.current.scrollLeft = scrollContainerRef.current.scrollWidth;
    }
  }, [statsData.isLoading]);

  const dynamicCpStats = [
    { platform: "LeetCode",       rating: statsData.leetcodeMax,              badge: `⚔️ Knight · ${statsData.leetcodeSolved} Solved`,  link: "https://leetcode.com/u/divyansh2005/" },
    { platform: "Codeforces",     rating: statsData.cfMax,                     badge: `🔵 Specialist · ${statsData.cfSolved} Solved`,    link: "https://codeforces.com/profile/Divyansh_Ahuja_08" },
    { platform: "CodeChef",       rating: statsData.ccMax,                     badge: `⭐ 3 Star · ${statsData.ccSolved} Solved`,        link: "https://www.codechef.com/users/divyanshahuja" },
    { platform: "GitHub", rating: "GitHub", badge: "Public repositories", link: "https://github.com/DivyanshAhuja08" },
    { platform: "Codolio Profile", rating: statsData.solved,                   badge: `🏆 ${statsData.activeDays} Active Days`,          link: "https://codolio.com/profile/ypVw6hwn" },
  ];

  const heatmapData = statsData.heatmap.length > 0 ? statsData.heatmap : CODOLIO_HEATMAP_DATA;

  const monthGroups = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const groups: Array<{
      key: string;
      label: string;
      columns: Array<Array<{ count: number; date: Date } | null>>;
    }> = [];

    const monthMap = new Map<string, Array<{ count: number; date: Date }>>();

    heatmapData.forEach((count, idx) => {
      const date = new Date(today);
      date.setDate(today.getDate() - (heatmapData.length - 1 - idx));

      const monthKey = `${date.getFullYear()}-${date.getMonth()}`;
      const monthDays = monthMap.get(monthKey);

      if (monthDays) {
        monthDays.push({ count, date });
        return;
      }

      monthMap.set(monthKey, [{ count, date }]);
    });

    for (const [monthKey, monthDays] of monthMap.entries()) {
      const lastGroup = groups[groups.length - 1];
      const firstDate = monthDays[0]?.date;
      const columns: Array<Array<{ count: number; date: Date } | null>> = [];

      for (let start = 0; start < monthDays.length; start += DAYS) {
        const column: Array<{ count: number; date: Date } | null> = monthDays.slice(start, start + DAYS);
        while (column.length < DAYS) {
          column.push(null);
        }
        columns.push(column);
      }

      if (!lastGroup || lastGroup.key !== monthKey) {
        groups.push({
          key: monthKey,
          label: firstDate ? MONTH_NAMES[firstDate.getMonth()] : "",
          columns,
        });
      }
    }

    return groups;
  }, [heatmapData]);

  // Compute color based on submission count — uses CSS classes defined in globals.css
  // Dark mode: indigo shades | Light mode: warm amber-brown shades
  const getCellColorClass = (count: number) => {
    if (count === 0) return "heatmap-empty";
    if (count <= 2) return "heatmap-l1";
    if (count <= 4) return "heatmap-l2";
    return "heatmap-l3";
  };

  return (
    <section id="achievements" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># achievements.json</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Achievements &amp; Stats
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            Milestones, coding performance, and continuous consistency.
          </p>
        </motion.div>

        {/* CP Stats */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="platforms grid gap-3 mb-8"
        >
          {dynamicCpStats.map((stat, i) => (
            <motion.a
              key={stat.platform}
              href={stat.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.15 + i * 0.08, duration: 0.5 }}
              className="p-5 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl text-center hover:border-[var(--border-hov)] hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(99,102,241,0.12)] transition-all duration-300 no-underline group"
            >
              <div className="font-mono text-[10px] text-[var(--text-dim)] uppercase tracking-widest mb-2">
                {stat.platform}
              </div>
              {/* Rating — shows skeleton pulse while loading */}
              {statsData.isLoading ? (
                <div className="h-9 w-20 mx-auto rounded-lg bg-[var(--bg-soft)] animate-pulse mb-1" />
              ) : (
                <div className="font-display font-extrabold text-3xl gradient-text mb-1">{stat.rating}</div>
              )}
              <p className="text-xs mb-2 text-[var(--text-muted)] break-words">
                {i < 3 ? "Peak rating" : i === 4 ? "Problems solved" : ""}
                {statsData.current[i] != null && " / Current " + statsData.current[i]}
                <br />{["divyansh2005", "Divyansh_Ahuja_08", "divyanshahuja", "DivyanshAhuja08", "ypVw6hwn"][i]}
              </p>
              {statsData.isLoading ? (
                <div className="h-3 w-28 mx-auto rounded bg-[var(--bg-soft)] animate-pulse mb-2" />
              ) : (
                <div className="text-xs text-[var(--text-muted)] mb-2">{stat.badge}</div>
              )}
              <span className="text-xs font-medium text-[var(--indigo)]">
                View Profile →
              </span>
            </motion.a>
          ))}
        </motion.div>

        {/* ── INTERACTIVE HEATMAP (NEW INTERESTING THING!) ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="panel-sheen mesh-card p-6 border border-[var(--border)] rounded-[2rem] mb-12 shadow-[0_12px_32px_rgba(0,0,0,0.26)] transition-all duration-300 hover:border-[rgba(255,184,77,0.24)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-[var(--border)] pb-4">
            <div className="flex items-center gap-2">
              <Calendar className="text-[var(--indigo)]" size={18} />
              <h3 className="font-display font-bold text-lg text-[var(--text)]">Coding Consistency Heatmap</h3>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs">
              <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                <Flame className="text-orange-500 fill-orange-500/20 animate-pulse" size={14} />
                <span>
                  Max Streak:{" "}
                  {statsData.isLoading ? (
                    <span className="inline-block w-14 h-3 rounded bg-[var(--bg-soft)] animate-pulse align-middle" />
                  ) : (
                    <strong className="text-[var(--text)]">{statsData.maxStreak} Days</strong>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                <Check className="text-[var(--green)]" size={14} />
                <span>
                  Consistency Rate:{" "}
                  {statsData.isLoading ? (
                    <span className="inline-block w-12 h-3 rounded bg-[var(--bg-soft)] animate-pulse align-middle" />
                  ) : (
                    <strong className="text-[var(--text)]">{statsData.consistencyRate}%</strong>
                  )}
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-[var(--text-muted)]">
                <span className="text-xs">Less</span>
                <span className="w-3 h-3 rounded-sm heatmap-empty" />
                <span className="w-3 h-3 rounded-sm heatmap-l1" />
                <span className="w-3 h-3 rounded-sm heatmap-l2" />
                <span className="w-3 h-3 rounded-sm heatmap-l3" />
                <span className="text-xs">More</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_240px] gap-4 items-start">
            {/* Heatmap Grid scrollable on mobile */}
            <div ref={scrollContainerRef} className="overflow-x-auto p-1 pb-2 scrollbar-custom" role="region" aria-label="Monthly coding activity" tabIndex={0}>
              <div className="flex min-w-max items-start gap-3 select-none">
                {monthGroups.map((group) => (
                  <div key={group.key} className="flex shrink-0 flex-col gap-2">
                    <div className="flex gap-[3px]">
                      {group.columns.map((column, columnIdx) => (
                        <div key={`${group.key}-${columnIdx}`} className="flex flex-col gap-[3px] shrink-0">
                          {column.map((cell, dIdx) => {
                            if (statsData.isLoading) {
                              return (
                                <div
                                  key={dIdx}
                                  className="w-3.5 h-3.5 rounded-[2px] heatmap-empty animate-pulse shrink-0"
                                />
                              );
                            }

                            if (!cell) {
                              return <div key={dIdx} className="w-3.5 h-3.5 shrink-0 opacity-0" />;
                            }

                            const isToday = cell.date.toDateString() === new Date().toDateString();

                            return (
                              <div
                                key={dIdx}
                                onPointerEnter={event => {
                                  if (event.pointerType === "mouse") setHoveredCell(cell);
                                }}
                                onPointerLeave={event => {
                                  if (event.pointerType === "mouse") setHoveredCell(null);
                                }}
                                onClick={() => setHoveredCell(cell)}
                                data-selected={hoveredCell?.date === cell.date}
                                className={`w-3.5 h-3.5 rounded-[2px] transition-all cursor-crosshair shrink-0 relative ${getCellColorClass(
                                   cell.count
                                 )} ${
                                  isToday
                                    ? "ring-1 ring-[var(--cyan)] ring-offset-1 ring-offset-[var(--bg)] scale-[1.08]"
                                    : ""
                                }`}
                              >
                                {isToday && (
                                  <span className="absolute inset-0 rounded-[2px] border border-[var(--cyan)] animate-pulse pointer-events-none" />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      ))}
                    </div>

                    <div className="pl-0.5 text-[10px] font-mono font-semibold text-[var(--text-dim)]">
                      {group.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Codolio Activity Dashboard */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-4 w-full">
              {/* Tooltip Inspector */}
              <div className="p-4 bg-[var(--bg-alt)] border border-[var(--border)] rounded-xl flex flex-col justify-center min-h-[96px] text-center md:text-left transition-all">
                {hoveredCell ? (
                  <div>
                    <div className="text-[10px] text-[var(--text-dim)] uppercase tracking-wider mb-0.5 font-mono">
                      {hoveredCell.date.toDateString() === new Date().toDateString()
                        ? "Today"
                        : hoveredCell.date.toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                    </div>
                    <div className="text-lg font-extrabold gradient-text">
                      {hoveredCell.count === 0 ? "No Submissions" : `${hoveredCell.count} Solved`}
                    </div>
                    <p className="text-[9px] text-[var(--text-muted)] mt-1">
                      {hoveredCell.count === 0
                        ? "Rest / system design study day."
                        : "Consistent logic development on competitive platforms."}
                    </p>
                  </div>
                ) : (
                  <div className="text-xs text-[var(--text-muted)] py-1 font-medium">
                    Tap or hover over a day to see problems solved.
                  </div>
                )}
              </div>

              {/* Codolio Activity Statistics & Month Data */}
              <div className="p-4 bg-[var(--bg-alt)] border border-[var(--border)] rounded-xl flex flex-col gap-2.5">
                <div className="text-[10px] font-bold text-[var(--indigo)] uppercase tracking-wider font-mono">
                  Codolio Activity Index
                </div>

                <div className="text-[11px] leading-tight mt-1">
                  <div>
                    <span className="text-[var(--text-dim)] block text-[9px] mb-0.5 font-mono">ACTIVE DAYS</span>
                    <strong className="text-[var(--text)] text-base font-display font-extrabold">
                      {statsData.activeDays} Days
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Achievement Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {ACHIEVEMENTS.map((ach, i) => (
            <motion.div
              key={ach.org}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.25 + i * 0.12, duration: 0.55, ease: "easeOut" }}
              className={`flex gap-4 p-5 rounded-xl border bg-gradient-to-br ${ach.style} hover:-translate-y-1 transition-all duration-300`}
            >
              <span className="text-3xl shrink-0">{ach.icon}</span>
              <div>
                <h4 className="font-bold text-[var(--text)] mb-0.5">{ach.title}</h4>
                <p className="text-sm text-[var(--indigo)] font-medium">{ach.org}</p>
                <p className="text-xs text-[var(--text-muted)] mt-0.5">{ach.detail}</p>
                {ach.cert && (
                  <a
                    href={ach.cert}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-3 text-[11px] text-[var(--cyan)] border-b border-[rgba(6,182,212,0.3)] hover:border-[var(--cyan)] transition-colors"
                  >
                    View Certificate <ExternalLink size={10} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5, duration: 0.55 }}
        >
          <h3 className="font-display font-bold text-xl text-[var(--text)] mb-5">Certifications</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTS.map((cert, i) => {
              const inner = (
                <div className="flex items-center gap-3 p-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-xl hover:border-[var(--border-hov)] hover:-translate-y-0.5 transition-all duration-200 h-full">
                  <span className="text-2xl shrink-0">{cert.icon}</span>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-[var(--text)]">{cert.name}</div>
                    <div className="text-[11px] text-[var(--text-dim)] mt-0.5">{cert.badge}</div>
                  </div>
                  {cert.link && <ExternalLink size={13} className="text-[var(--text-dim)] shrink-0" />}
                </div>
              );

              return (
                <motion.div
                  key={cert.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.55 + i * 0.07, duration: 0.4 }}
                >
                  {cert.link ? (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                      {inner}
                    </a>
                  ) : (
                    inner
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
