"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";

const NAV_LINKS = [
  { label: "About",        href: "#about" },
  { label: "Skills",       href: "#skills" },
  { label: "Experience",   href: "#experience" },
  { label: "Projects",     href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact",      href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState("");
  const [menuOpen, setMenuOpen]   = useState(false);
  const { theme, toggleTheme } = useTheme();

  /* Scroll → frosted glass */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section highlight via IntersectionObserver */
  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.4 }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  /* Close menu on ESC */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 px-4 pt-4 transition-all duration-300`}
    >
      <nav
        className={`mx-auto flex h-[72px] max-w-6xl items-center justify-between rounded-full border px-4 sm:px-6 transition-all duration-300 ${
          scrolled
            ? "border-[var(--glass-border)] bg-[var(--glass-bg)] shadow-[0_18px_48px_rgba(0,0,0,0.18)] backdrop-blur-xl"
            : "border-[var(--glass-border)] bg-[var(--glass-bg-light)] backdrop-blur-md"
        }`}
      >
        {/* Logo */}
        <Link href="#hero" className="group flex items-center gap-2 sm:gap-3 shrink-0">
          <span className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] shadow-sm ring-2 ring-transparent group-hover:ring-[var(--amber)] transition-all duration-300">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.jpg" alt="Divyansh Ahuja" className="h-full w-full object-cover rounded-full" />
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-sm font-semibold tracking-[0.18em] text-[var(--text)]">
              DIVYANSH AHUJA
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--text-dim)] group-hover:text-[var(--amber)] transition-colors">
             Software Engineer 
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--glass-bg)] px-2 py-1 backdrop-blur-sm">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-[rgba(255,184,77,0.14)] text-[var(--amber)]"
                    : "text-[var(--text-muted)] hover:bg-[var(--glass-hover)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
          <a
            href="#contact"
            className="ml-3 rounded-full bg-[linear-gradient(135deg,var(--amber),#ff8c5a)] px-4 py-2 text-sm font-semibold text-[#20160a] shadow-[0_12px_24px_rgba(255,184,77,0.25)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_28px_rgba(255,184,77,0.32)]"
          >
            Hire Me
          </a>
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[var(--amber)] hover:text-[var(--amber)]"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        {/* Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] shadow-sm transition-all hover:border-[var(--amber)] hover:text-[var(--amber)]"
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            className="flex flex-col gap-[5px] rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-3 shadow-sm"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            <motion.span
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-5 origin-center rounded-full bg-[var(--text)]"
            />
            <motion.span
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              className="block h-[2px] w-5 rounded-full bg-[var(--text)]"
            />
            <motion.span
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              className="block h-[2px] w-5 origin-center rounded-full bg-[var(--text)]"
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-6xl overflow-hidden rounded-[1.75rem] border border-[var(--glass-border)] bg-[var(--mobile-menu-bg)] shadow-[0_20px_48px_rgba(0,0,0,0.18)] backdrop-blur-xl md:hidden"
          >
            <div className="flex flex-col gap-2 p-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition-all hover:bg-[var(--glass-hover)] hover:text-[var(--text)]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 rounded-xl bg-[linear-gradient(135deg,var(--amber),#ff8c5a)] px-4 py-3 text-center text-sm font-semibold text-[#20160a]"
              >
                Hire Me
              </a>
              <button
                type="button"
                onClick={toggleTheme}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] px-4 py-3 text-sm font-medium text-[var(--text-muted)] transition-all hover:border-[var(--amber)] hover:text-[var(--text)]"
              >
                {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
