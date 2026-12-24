"use client";

import { motion } from "framer-motion";
import { LayoutTemplate, Radio, Zap, Users } from "lucide-react";
import { profile, capabilities } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

const iconMap = {
  layout: LayoutTemplate,
  radio: Radio,
  zap: Zap,
  users: Users,
};

export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="divider-line mb-14 sm:mb-20" />

      <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-12">
        {/* Left Bio */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <p className="eyebrow">01 — About Me</p>
          <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-fg">
            Focused on responsive, fast, user-centric frontends.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-muted">
            {profile.aboutText}
          </p>

          {/* Domains */}
          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              Domains worked on
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {profile.domains.map((domain) => (
                <span
                  key={domain}
                  className="rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-medium text-accent"
                >
                  {domain}
                </span>
              ))}
            </div>
          </div>

          {/* Core Frontend Stack */}
          <div className="mt-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-subtle">
              Core frontend stack
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {profile.coreStack.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-line bg-surface px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Right 2x2 Capability Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {capabilities.map((cap, idx) => {
            const Icon = iconMap[cap.icon] || LayoutTemplate;
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
              >
                <SpotlightCard className="h-full rounded-2xl p-5 sm:p-6">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-base font-bold text-fg">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {cap.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
