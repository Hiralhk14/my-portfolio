"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Radio, Gauge, Wrench } from "lucide-react";
import { marqueeSkills, skillGroups } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

const groupIcons = [Code2, Layers, Radio, Gauge, Wrench];

export default function Skills() {
  return (
    <section
      id="skills"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="divider-line mb-14 sm:mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="eyebrow">03 — Technical Skills</p>
        <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-fg">
          Frontend stack &amp; tools.
        </h2>
        <p className="mt-3 max-w-xl text-[15px] text-muted">
          Focused purely on frontend engineering — UI architecture, state
          management, API integration, real-time interfaces, testing, and web
          performance.
        </p>
      </motion.div>

      {/* Infinite Marquee Strip */}
      <div className="marquee-wrap mask-fade-x mt-9 overflow-hidden py-2">
        <div className="animate-marquee gap-2.5 pr-2.5">
          {[...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-muted whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Responsive Skill Groups Grid */}
      <div className="mt-8 grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, idx) => {
          const Icon = groupIcons[idx] || Code2;
          const isWide = idx === 1;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05 }}
              className={isWide ? "sm:col-span-2 lg:col-span-2" : ""}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-xs text-subtle">
                      {group.index}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                      <Icon size={17} />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-fg">
                    {group.category}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-line bg-elevated/70 px-3 py-1.5 text-xs font-medium text-fg/90 transition-colors hover:border-accent/45"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {group.showFlow && (
                  <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 font-mono text-[10px] text-subtle">
                    <span className="rounded border border-line bg-elevated px-2 py-0.5 text-fg">
                      UI
                    </span>
                    <span className="relative h-px flex-1 bg-line">
                      <span className="animate-flow-dot absolute -top-[2.5px] h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    <span className="rounded border border-accent/30 bg-accent-soft px-2 py-0.5 text-accent">
                      STATE
                    </span>
                    <span className="relative h-px flex-1 bg-line">
                      <span
                        className="animate-flow-dot absolute -top-[2.5px] h-1.5 w-1.5 rounded-full bg-accent-secondary"
                        style={{ animationDelay: "1.1s" }}
                      />
                    </span>
                    <span className="rounded border border-line bg-elevated px-2 py-0.5 text-fg">
                      REST / GraphQL
                    </span>
                  </div>
                )}
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
