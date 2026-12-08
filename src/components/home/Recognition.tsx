"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { awards } from "@/data/achievements";
import { responsibilities } from "@/data/responsibilities";
import { CircuitDiagram, CircuitWide } from "@/components/scientific/CircuitDiagram";
import { MathCornerAccent } from "@/components/scientific/MathAnnotations";

export function Recognition() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative w-full border-b border-border py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <CircuitWide className="absolute top-0 left-0 h-1/2 w-full opacity-70" />
        <MathCornerAccent className="absolute bottom-0 left-0 h-48 w-72" />
      </div>
      <div className="page-shell relative z-10">
        <motion.p
          className="eyebrow-bronze mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          07 / Recognition & Contributions
        </motion.p>
        <motion.h2
          className="section-heading mb-14"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          Beyond the classroom and
          <br />
          research laboratory.
        </motion.h2>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[55fr_45fr]">
          {/* Left — awards + responsibilities */}
          <div>
            <h3 className="font-sans text-[0.72rem] uppercase tracking-[0.18em] text-muted mb-6">
              Awards & Scholarships
            </h3>
            <ul className="space-y-0">
              {awards.map((award, i) => (
                <motion.li
                  key={`${award.year}-${award.title}`}
                  className="grid grid-cols-[6rem_1fr] border-t border-grid py-5"
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.42, delay: 0.12 + i * 0.055 }}
                >
                  <span
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.68rem] text-bronze opacity-80 pt-0.5"
                  >
                    {award.year}
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-medium text-deep-navy">
                      {award.title}
                    </p>
                    {award.detail && (
                      <p className="mt-1 text-[0.85rem] text-steel leading-relaxed">
                        {award.detail}
                      </p>
                    )}
                  </div>
                </motion.li>
              ))}
              <li className="border-t border-grid" />
            </ul>

            <h3 className="font-sans text-[0.72rem] uppercase tracking-[0.18em] text-muted mt-10 mb-6">
              Academic Responsibilities
            </h3>
            <ul className="space-y-0">
              {responsibilities.map((r, i) => (
                <motion.li
                  key={`${r.role}-${r.date}`}
                  className="grid grid-cols-1 border-t border-grid py-5 gap-1"
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.42, delay: 0.2 + i * 0.055 }}
                >
                  <p
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.65rem] uppercase tracking-[0.12em] text-bronze opacity-80"
                  >
                    {r.date}
                  </p>
                  <p className="text-[0.95rem] font-medium text-deep-navy">{r.role}</p>
                  <p className="text-[0.88rem] text-steel">{r.event}</p>
                  {r.place && (
                    <p className="text-[0.82rem] text-muted">{r.place}</p>
                  )}
                </motion.li>
              ))}
              <li className="border-t border-grid" />
            </ul>
          </div>

          {/* Right — SATYAMEBA callout */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <div className="relative overflow-hidden border border-border bg-surface-blue p-8 lg:p-10">
              {/* Circuit diagram background */}
              <div className="pointer-events-none absolute inset-0">
                <CircuitDiagram className="h-full w-full opacity-70" />
              </div>

              <div className="relative z-10">
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.65rem] uppercase tracking-[0.18em] text-navy opacity-70 mb-4"
                >
                  HPC Infrastructure
                </p>
                <h3 className="font-serif text-[1.5rem] font-bold text-deep-navy leading-tight">
                  SATYAMEBA
                  <br />
                  Supercomputer
                </h3>
                <p className="mt-4 text-[0.92rem] leading-relaxed text-steel">
                  Contributed to the development of the first private university
                  supercomputer in East India at UEM Kolkata — including GPU
                  cluster configuration and HPC optimization for AI and deep
                  learning research.
                </p>
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="mt-5 text-[0.68rem] text-muted uppercase tracking-[0.12em]"
                >
                  University of Engineering & Management, Kolkata
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
