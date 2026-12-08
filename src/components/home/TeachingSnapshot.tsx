"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { uemCourses, iiestTACourses } from "@/data/teaching";
import { CircuitWide } from "@/components/scientific/CircuitDiagram";
import { MathCornerAccent } from "@/components/scientific/MathAnnotations";

export function TeachingSnapshot() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const allUEMCourses = uemCourses.flatMap((e) => e.courses);
  const uniqueUEM = [...new Set(allUEMCourses)];
  const iiestAll = iiestTACourses.flatMap((e) => e.courses);
  const uniqueIIEST = [...new Set(iiestAll)];

  return (
    <section ref={ref} className="relative w-full border-b border-border bg-surface py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <CircuitWide className="absolute top-0 left-0 h-1/2 w-full" />
        <MathCornerAccent className="absolute bottom-0 right-0 h-48 w-72" />
      </div>
      <div className="page-shell relative z-10">
        <motion.p
          className="eyebrow-bronze mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          06 / Teaching & Mentorship
        </motion.p>
        <motion.h2
          className="section-heading mb-14"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          Teaching, mentoring, and
          <br />
          building research capabilities.
        </motion.h2>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* UEM */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <p
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-3 opacity-80"
            >
              2024 – Present
            </p>
            <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy mb-1">
              UEM Kolkata
            </h3>
            <p className="text-[0.82rem] text-muted mb-5">
              Faculty in CSE (IoT, CS, BT) Department
            </p>
            <ul className="space-y-2">
              {uniqueUEM.map((c) => (
                <li key={c} className="flex items-start gap-2 text-[0.88rem] text-steel">
                  <span className="mt-2 block size-1 shrink-0 rounded-full bg-bronze opacity-60" />
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* IIEST */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.22 }}
          >
            <p
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-3 opacity-80"
            >
              2018 – 2024
            </p>
            <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy mb-1">
              IIEST Shibpur
            </h3>
            <p className="text-[0.82rem] text-muted mb-5">
              Teaching Assistant — B.Tech. students
            </p>
            <ul className="space-y-2">
              {uniqueIIEST.map((c) => (
                <li key={c} className="flex items-start gap-2 text-[0.88rem] text-steel">
                  <span className="mt-2 block size-1 shrink-0 rounded-full bg-steel opacity-60" />
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Supervision */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <p
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-3 opacity-80"
            >
              July 2024 – Present
            </p>
            <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy mb-1">
              Research Supervision
            </h3>
            <p className="text-[0.82rem] text-muted mb-5">
              IEDC Lab — Dept. of CSE (IoT, CS & BT), UEM Kolkata
            </p>
            <ul className="space-y-2">
              {["Artificial Intelligence", "Natural Language Processing", "Large Language Models", "Computer Vision"].map((c) => (
                <li key={c} className="flex items-start gap-2 text-[0.88rem] text-steel">
                  <span className="mt-2 block size-1 shrink-0 rounded-full bg-navy opacity-60" />
                  {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href="/teaching" className="cta-text text-[0.88rem]">
                View full teaching record
                <ArrowRight className="size-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
