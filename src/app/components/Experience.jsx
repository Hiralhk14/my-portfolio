"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, CheckCircle2, GraduationCap } from "lucide-react";
import { experiences, education } from "../data/portfolioData";
import SpotlightCard from "./SpotlightCard";

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="divider-line mb-14 sm:mb-20" />

      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45 }}
      >
        <p className="eyebrow">02 — Experience</p>
        <h2 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-tight text-fg">
          Work experience &amp; education.
        </h2>
      </motion.div>

      {/* Work Timeline */}
      <div className="relative mt-10 space-y-6 sm:space-y-8">
        <div
          aria-hidden="true"
          className="hidden md:block absolute top-4 bottom-4 left-[216px] w-px bg-gradient-to-b from-accent/50 via-line to-transparent"
        />

        {experiences.map((job, idx) => (
          <motion.div
            key={`${job.company}-${job.period}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="grid gap-3 md:grid-cols-[200px_32px_1fr] md:gap-0 items-start"
          >
            {/* Left Date Rail */}
            <div className="md:pr-6 md:pt-5 md:text-right">
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent md:justify-end">
                <Calendar size={12} />
                {job.period}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-subtle md:justify-end">
                <MapPin size={12} />
                {job.location}
              </p>
            </div>

            {/* Node Dot */}
            <div className="hidden md:flex justify-center pt-5">
              <span className="relative z-10 flex h-5 w-5 items-center justify-center rounded-full border border-accent/40 bg-accent-soft">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
            </div>

            {/* Role Card */}
            <SpotlightCard className="rounded-2xl p-5 sm:p-7 md:ml-4">
              <div className="flex items-start gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft font-display text-base font-bold text-accent">
                  {job.monogram}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-fg">
                    {job.role}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-subtle">
                    {job.company}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {job.summary}
              </p>

              <ul className="mt-5 space-y-2.5">
                {job.highlights.map((point, i) => (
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

              <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                {job.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-line bg-elevated/70 px-2.5 py-1 font-mono text-[11px] text-subtle"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>

      {/* Education Row */}
      <div className="mt-14">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-subtle">
          Education
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {education.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
            >
              <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent">
                    <GraduationCap size={18} />
                  </span>
                  <span className="font-display text-2xl font-extrabold tracking-tight text-fg/15">
                    {edu.short}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-base font-bold text-fg">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{edu.institution}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs text-subtle">
                    <span className="font-mono">{edu.period}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} />
                      {edu.location}
                    </span>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
