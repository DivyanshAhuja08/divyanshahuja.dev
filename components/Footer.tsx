"use client";

const SOCIALS = [
  { href: "https://github.com/DivyanshAhuja08", label: "GH" },
  { href: "https://linkedin.com/in/divyanshahuja08", label: "LI" },
  { href: "https://leetcode.com/u/divyansh2005/", label: "LC" },
  { href: "https://codeforces.com/profile/Divyansh_Ahuja_08", label: "CF" },
  { href: "mailto:divyanshahuja818@gmail.com", label: "EM" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-[2rem] border border-[var(--glass-border)] bg-[var(--glass-bg)] px-6 py-6 shadow-[0_18px_38px_rgba(0,0,0,0.12)] backdrop-blur-xl sm:flex-row">
        <div>
          <span className="font-mono text-lg font-bold text-[var(--text)]">
            <span className="text-[var(--amber)]">&lt;</span>
            DA
            <span className="text-[var(--amber)]">/&gt;</span>
          </span>
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-dim)]">
            
          </div>
        </div>

        <p className="text-center text-xs text-[var(--text-dim)]">
          Copyright {new Date().getFullYear()} Divyansh Ahuja. All rights reserved.
        </p>

        <div className="flex gap-2">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border)] font-mono text-[11px] font-bold text-[var(--text-muted)] transition-all hover:-translate-y-0.5 hover:border-[var(--amber)] hover:text-[var(--amber)]"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
