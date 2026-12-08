"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { researchAreas } from "@/data/research";
import { CircuitWide } from "@/components/scientific/CircuitDiagram";
import { MathScatterWide } from "@/components/scientific/MathAnnotations";

export function ResearchDomains() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative w-full border-b border-border py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <CircuitWide className="absolute inset-0 h-full w-full" />
        <MathScatterWide className="absolute inset-0 h-full w-full" />
      </div>
      <div className="page-shell relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[38fr_62fr]">
          {/* Left sticky heading */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <motion.p
              className="eyebrow-bronze mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              02 / Areas of Interest
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Research across
              <br />
              interconnected
              <br />
              disciplines.
            </motion.h2>
            <motion.p
              className="mt-5 text-[0.95rem] leading-relaxed text-steel max-w-[36ch]"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.18 }}
            >
              Ten active research areas spanning network science, decision theory,
              and applied machine learning.
            </motion.p>
          </div>

          {/* Right — domain list */}
          <div>
            <ul>
              {researchAreas.map((area, i) => (
                <motion.li
                  key={area.slug}
                  initial={{ opacity: 0, x: 12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.42, delay: 0.08 + i * 0.045 }}
                >
                  <div className="flex gap-6 border-t border-grid py-5">
                    <span
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                      className="w-10 shrink-0 text-[0.7rem] text-bronze opacity-80 pt-1"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-sans text-[1.02rem] font-semibold text-deep-navy">
                        {area.title}
                      </h3>
                      <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                        {area.summary}
                      </p>
                    </div>
                  </div>
                </motion.li>
              ))}
              <li className="border-t border-grid" />
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
