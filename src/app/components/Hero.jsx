"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Download,
  MapPin,
  Mail,
  CheckCircle2,
  Sparkles,
  Layers,
  Smartphone,
} from "lucide-react";
import { LinkedinIcon } from "./SocialIcons";
import { profile } from "../data/portfolioData";

const codeLines = [
  { num: 1, content: <><span className="text-teal-400">const</span> <span className="text-slate-100">developer</span> = {"{"}</> },
  { num: 2, content: <>{"  "}name: <span className="text-sky-300">&apos;{profile.name}&apos;</span>,</> },
  { num: 3, content: <>{"  "}role: <span className="text-sky-300">&apos;Frontend Developer&apos;</span>,</> },
  { num: 4, content: <>{"  "}experience: <span className="text-amber-300">&apos;3.5+ years&apos;</span>,</> },
  { num: 5, content: <>{"  "}core: [<span className="text-sky-300">&apos;React.js&apos;</span>, <span className="text-sky-300">&apos;Next.js&apos;</span>],</> },
  { num: 6, content: <>{"  "}styling: [<span className="text-sky-300">&apos;Tailwind&apos;</span>, <span className="text-sky-300">&apos;MUI&apos;</span>],</> },
  { num: 7, content: <>{"  "}state: [<span className="text-sky-300">&apos;Redux&apos;</span>, <span className="text-sky-300">&apos;React Query&apos;</span>],</> },
  { num: 8, content: <>{"  "}focus: <span className="text-emerald-300">&apos;Fast &amp; Responsive UI&apos;</span>,</> },
  { num: 9, content: <>{"};"}<span className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] bg-teal-400 animate-blink" /></> },
];

const focusHighlights = [
  "REST APIs & GraphQL",
  "WebSocket / Socket.IO",
  "Jest & RTL Testing",
  "Performance & SSR",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Availability + Location */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-600/25 bg-accent-soft px-3.5 py-1 text-xs font-medium text-accent">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              {profile.availability}
            </span>

            <span className="inline-flex items-center gap-1.5 text-xs text-subtle">
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>

          {/* Display Name */}
          <h1 className="font-display text-4xl sm:text-6xl lg:text-[64px] font-extrabold tracking-[-0.03em] leading-[1.02] text-fg">
            {profile.name}
            <span className="mt-1.5 block text-2xl sm:text-4xl lg:text-[40px] font-bold text-gradient">
              {profile.role}
            </span>
          </h1>

          {/* Mono Role Tags */}
          <p className="eyebrow mt-5">{profile.roleTags}</p>

          {/* Summary */}
          <p className="mt-5 max-w-xl text-[15px] sm:text-base leading-relaxed text-muted">
            {profile.summary}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="btn-primary inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
            >
              Explore My Work
              <ArrowRight size={15} />
            </a>

            <a
              href={profile.resumeUrl}
              download="HiralK_Resume.pdf"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-line bg-surface px-6 py-2.5 text-sm font-medium text-fg transition-colors hover:border-accent/45 hover:bg-accent-soft hover:text-accent"
            >
              <Download size={15} />
              Download Resume
            </a>

            <div className="flex items-center gap-2 pl-1">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <LinkedinIcon size={17} />
              </a>
              <a
                href={`mailto:${profile.email}`}
                aria-label="Send email"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <Mail size={17} />
              </a>
              {/* <a
                href={profile.phoneHref}
                aria-label="Call Hiral"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-muted transition-colors hover:border-accent/45 hover:text-accent"
              >
                <Phone size={16} />
              </a> */}
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-10 grid max-w-md grid-cols-3 gap-4 sm:gap-6 border-t border-line pt-6">
            {profile.stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-fg">
                  {stat.value}
                </p>
                <p className="mt-0.5 text-[11px] sm:text-xs text-subtle">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Layered Frontend Workspace Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          {/* Ambient glow frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-4 rounded-[32px] bg-gradient-to-br from-accent/18 via-transparent to-accent-secondary/18 blur-2xl"
          />

          <div className="relative rounded-3xl border border-line bg-surface/65 p-4 sm:p-5 backdrop-blur-sm shadow-sm">
            {/* Top Mini Badges */}
            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
              <motion.span
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1 font-mono text-[10.5px] font-medium text-accent"
              >
                <Sparkles size={11} />
                Frontend Focused
              </motion.span>

              <motion.span
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                className="inline-flex items-center gap-1.5 rounded-full border border-line bg-elevated/80 px-3 py-1 font-mono text-[10.5px] text-muted"
              >
                <Smartphone size={11} className="text-accent-secondary" />
                Mobile Friendly UI
              </motion.span>
            </div>ī

            {/* Dark JavaScript Editor Card (stays crisp in both themes) */}
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0d1518] shadow-[0_20px_45px_-22px_rgba(10,20,22,0.65)]">
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400/85" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  hiral.config.js
                </span>
                <span className="rounded bg-white/5 px-1.5 py-0.5 font-mono text-[9.5px] text-teal-300">
                  JS
                </span>
              </div>

              <div className="overflow-x-auto px-3 py-4 sm:px-4 font-mono text-[11.5px] sm:text-[12px] leading-[1.75]">
                {codeLines.map((line) => (
                  <div key={line.num} className="flex items-start gap-3">
                    <span className="w-4 shrink-0 select-none text-right text-[10.5px] text-slate-600">
                      {line.num}
                    </span>
                    <span className="whitespace-pre text-slate-300">
                      {line.content}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Capabilities Grid */}
            <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {focusHighlights.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 rounded-xl border border-line bg-elevated/60 px-3 py-2.5 text-xs font-medium text-fg/90"
                >
                  <CheckCircle2 size={14} className="shrink-0 text-accent" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Shipped Domains Strip */}
            {/* <div className="mt-3.5 rounded-xl border border-line bg-base/70 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-subtle">
                  <Layers size={12} className="text-accent" />
                  Product Domains
                </span>
                <span className="font-mono text-[10.5px] font-medium text-accent">
                  4 Live Builds
                </span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {profile.domains.map((domain) => (
                  <span
                    key={domain}
                    className="rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-muted"
                  >
                    {domain}
                  </span>
                ))}
              </div>
            </div> */}
          </div>
        </motion.div>
      </div>

      {/* Scroll Hint */}
      {/* <div className="mt-12 hidden sm:flex justify-center">
        <a
          href="#about"
          className="inline-flex flex-col items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-subtle transition-colors hover:text-accent"
        >
          Scroll to explore
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={13} />
          </motion.span>
        </a>
      </div> */}
    </section>
  );
}
