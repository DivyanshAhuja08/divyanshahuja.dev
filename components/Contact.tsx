"use client";

import { profiles, resume } from "@/lib/profile";
import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { LinkedinIcon } from "@/components/icons/LinkedinIcon";

const CONTACT_INFO = [
  { icon: <Mail size={18} />,     label: "Email",    value: "divyanshahuja818@gmail.com", href: "mailto:divyanshahuja818@gmail.com" },
  { icon: <LinkedinIcon size={18} />, label: "LinkedIn", value: "linkedin.com/in/divyanshahuja08", href: "https://linkedin.com/in/divyanshahuja08" },
  { icon: <GithubIcon size={18} />, label: "GitHub",   value: "github.com/DivyanshAhuja08",  href: "https://github.com/DivyanshAhuja08" },
  { icon: <Phone size={18} />,    label: "Phone",    value: "+91 7015051481",               href: "tel:+917015051481" },
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setErrorMsg("Please enter your name, email and a message.");
      setStatus("error");
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Failed to send message.");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" ref={ref} className="section-shell py-20 sm:py-28 px-4 sm:px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="eyebrow font-mono text-xs block mb-4"># contact.exe</span>
          <h2 className="font-display font-bold text-4xl md:text-5xl text-[var(--text)] mb-3">
            Let&apos;s Build Something Meaningful
          </h2>
          <p className="text-[var(--text-muted)] max-w-md mx-auto">
            I am currently open to internships and full-time opportunities in software engineering, backend development, full-stack development, Generative AI, Agentic AI, and cloud engineering. I am graduating in 2027 and excited to contribute to innovative teams solving challenging engineering problems.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* ── Left: Info ── */}
          <motion.div
            initial={{ opacity: 0, x: -32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="filters">
              <a href={resume} download>Download Resume</a>
              <a href={resume} target="_blank" rel="noreferrer">Preview PDF</a>
              {Object.entries(profiles).slice(2).map(([label, href]) => <a key={label} href={href}>{label}</a>)}
            </div>

            <div className="flex flex-col gap-3">
              {CONTACT_INFO.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="panel-sheen flex items-center gap-4 p-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-[1.4rem] hover:border-[var(--border-hov)] hover:translate-x-1 hover:bg-[rgba(255,184,77,0.04)] transition-all duration-200 no-underline group"
                >
                  <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-[rgba(99,102,241,0.1)] text-[var(--indigo)] shrink-0 group-hover:bg-[rgba(99,102,241,0.18)] transition-colors">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-[10px] text-[var(--text-dim)] mb-0.5">{info.label}</div>
                    <div className="text-sm font-medium text-[var(--text)]">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            initial={{ opacity: 0, x: 32 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="panel-sheen mesh-card p-8 border border-[var(--border)] rounded-[2rem]"
          >
            <form aria-live="polite" onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-medium text-[var(--text-muted)]">
                    Your Name <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="px-3 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] text-sm placeholder:text-[var(--text-dim)] focus:border-[var(--indigo)] focus:ring-2 focus:ring-[rgba(99,102,241,0.15)] outline-none transition-all"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-medium text-[var(--text-muted)]">
                    Email Address <span className="text-red-400">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="px-3 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] text-sm placeholder:text-[var(--text-dim)] focus:border-[var(--indigo)] focus:ring-2 focus:ring-[rgba(99,102,241,0.15)] outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="subject" className="text-xs font-medium text-[var(--text-muted)]">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Opportunity / Collaboration / Question"
                  className="px-3 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] text-sm placeholder:text-[var(--text-dim)] focus:border-[var(--indigo)] focus:ring-2 focus:ring-[rgba(99,102,241,0.15)] outline-none transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-medium text-[var(--text-muted)]">
                  Message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity..."
                  className="px-3 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border)] text-[var(--text)] text-sm placeholder:text-[var(--text-dim)] focus:border-[var(--indigo)] focus:ring-2 focus:ring-[rgba(99,102,241,0.15)] outline-none transition-all resize-none"
                />
              </div>

              {/* Status message */}
              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[rgba(34,197,94,0.1)] border border-[rgba(34,197,94,0.25)] text-[var(--green)] text-sm"
                >
                  <CheckCircle size={16} /> Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.25)] text-red-400 text-sm"
                >
                  <AlertCircle size={16} /> {errorMsg}
                </motion.div>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold text-white bg-gradient-to-r from-[var(--indigo)] to-[var(--violet)] hover:opacity-90 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:translate-y-0 transition-all shadow-[0_4px_20px_rgba(99,102,241,0.3)]"
              >
                {status === "loading" ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
