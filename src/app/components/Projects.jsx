"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Plus, X, ArrowRight } from "lucide-react";
import { projects } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

export default function Projects() {
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    if (!selected) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelected(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="divider-line mb-14 sm:mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="eyebrow">04 — Projects</p>
        <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-fg">
          Products I&apos;ve worked on.
        </h2>
        <p className="mt-3 max-w-xl text-[15px] text-muted">
          Key frontend and Admin Panel applications across Fantasy Sports,
          Sports Prediction, Live Cricket, and iGaming. Click any project to
          read full responsibilities and details.
        </p>
      </motion.div>

      {/* Details-Only Editorial Project Cards */}
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06 }}
          >
            <SpotlightCard
              as="article"
              className="flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                {/* Top Metadata */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-medium text-subtle">
                      {project.index}
                    </span>
                    <span className="rounded-full border border-accent/25 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                      {project.domain}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-subtle">
                    {project.type}
                  </span>
                </div>

                {/* Title & Role */}
                <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold tracking-tight text-fg">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-subtle">
                  {project.subtitle}
                </p>

                <p className="mt-3.5 text-sm leading-relaxed text-muted">
                  {project.summary}
                </p>

                {/* Role Pill */}
                <p className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated/60 px-3 py-1.5 text-xs font-medium text-fg/90">
                  <ArrowRight size={12} className="shrink-0 text-accent" />
                  <span>{project.role}</span>
                </p>

                {/* Concise Key Highlights Preview */}
                <ul className="mt-5 space-y-2 border-t border-line pt-4">
                  {project.highlights.slice(0, 2).map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Stack + Read Full Details */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-line bg-elevated/60 px-2 py-0.5 font-mono text-[10.5px] text-subtle"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 text-xs font-semibold text-base transition-opacity hover:opacity-85 cursor-pointer shrink-0"
                >
                  View Details
                  <Plus size={14} />
                </button>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Full Project Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="surface-card relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-surface p-5 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close project details"
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-elevated text-muted transition-colors hover:text-fg cursor-pointer"
              >
                <X size={17} />
              </button>

              <div className="flex flex-wrap items-center gap-2 pr-12">
                <span className="eyebrow">{selected.domain}</span>
                <span className="text-subtle">·</span>
                <span className="font-mono text-xs text-subtle">
                  {selected.type}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-2 pr-10 font-display text-2xl sm:text-3xl font-bold text-fg"
              >
                {selected.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-subtle">
                {selected.subtitle}
              </p>

              <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-muted">
                {selected.summary}
              </p>

              <div className="mt-5 rounded-xl border border-accent/20 bg-accent-soft px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  Contribution Area
                </p>
                <p className="mt-1 text-sm font-semibold text-fg">
                  {selected.role}
                </p>
              </div>

              <div className="mt-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
                  Key Responsibilities &amp; Details
                </p>
                <ul className="mt-3.5 space-y-3">
                  {selected.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-elevated px-2.5 py-1 font-mono text-[11px] text-fg/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
