"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { navigation, resume } from "@/lib/profile";

export default function Navbar() {
  const [active, setActive] = useState("hero");
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) setActive(entry.target.id);
      }
    }, { rootMargin: "-12% 0px -75% 0px" });
    document.querySelectorAll("main section[id]").forEach(section => observer.observe(section));
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => {
      observer.disconnect();
      document.removeEventListener("keydown", close);
    };
  }, []);

  return (
    <header className="topbar">
      <nav className="wrap" aria-label="Main">
        <a href="#hero" className="wordmark" aria-label="Divyansh Ahuja home" onClick={() => setOpen(false)}>
          DA
        </a>
        <div className="nav-links" id="nav-links" data-open={open}>
          {navigation.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}
              aria-current={active === link.href.slice(1) ? "location" : undefined}>
              {link.label}
            </a>
          ))}
        </div>
        <div className="nav-tools">
          <button type="button" onClick={toggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}>
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>
          <a className="resume-link" href={resume} download>Resume <ArrowUpRight size={16} /></a>
          <button type="button" className="menu-toggle" aria-label="Toggle navigation menu"
            aria-controls="nav-links" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>
    </header>
  );
}
