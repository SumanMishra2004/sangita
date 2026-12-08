"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { NetworkGraph } from "@/components/scientific/NetworkGraph";
import { MathAnnotationSection } from "@/components/scientific/MathAnnotations";

export function ResearchPhilosophy() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="w-full border-b border-border py-24 lg:py-32">
      <div className="page-shell">
        <motion.p
          className="eyebrow-bronze mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          01 / Research Philosophy
        </motion.p>

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[55fr_45fr]">
          {/* Left */}
          <div>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Understanding complex systems
              <br />
              through computational thinking.
            </motion.h2>

            <motion.div
              className="mt-8 space-y-5 max-w-[58ch]"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-[1.02rem] leading-[1.74] text-foreground/80">
                From individual behaviour to collective intelligence, my academic
                interests focus on understanding how interactions, relationships,
                and information shape dynamic real-world systems.
              </p>
              <p className="text-[1.02rem] leading-[1.74] text-foreground/80">
                By combining mathematical modelling, network science, artificial
                intelligence, and data-driven methods, my research explores the
                mechanisms behind influence, opinion formation, and collaborative
                decision-making.
              </p>
            </motion.div>

            {/* Doctoral thesis callout */}
            <motion.div
              className="mt-10 border-l-2 border-bronze pl-5"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.35 }}
            >
              <p
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.68rem] uppercase tracking-[0.15em] text-bronze mb-2"
              >
                Doctoral Thesis — IIEST Shibpur, 2019–2026
              </p>
              <p className="text-[0.95rem] italic leading-relaxed text-steel">
                "Influence Aware Analysis of Dynamic Real-World Social Networks:
                From Behavioural Modelling to Large Scale Group Decision Making."
              </p>
            </motion.div>
          </div>

          {/* Right — network illustration */}
          <motion.div
            className="relative flex flex-col"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="relative h-80 lg:h-full min-h-[320px]">
              <NetworkGraph animated opacity={0.38} className="absolute inset-0" />
              <div className="absolute inset-0">
                <MathAnnotationSection />
              </div>
            </div>

            {/* Legend */}
            <div className="mt-4 flex flex-wrap gap-5" aria-hidden="true">
              {[
                { color: "bg-navy", label: "Community A" },
                { color: "bg-steel", label: "Community B" },
                { color: "bg-bronze", label: "Community C" },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <span className={`inline-block size-2 rounded-full ${item.color} opacity-70`} />
                  <span
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.65rem] uppercase tracking-wider text-muted"
                  >
                    {item.label}
                  </span>
                </div>
              ))}
              <div className="flex items-center gap-2">
                <span className="inline-block h-[1px] w-5 bg-bronze opacity-60" />
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.65rem] uppercase tracking-wider text-muted"
                >
                  Cross-community edge
                </span>
              </div>
            </div>
            <p
              className="mt-3 text-[0.72rem] text-muted"
              style={{ fontFamily: "var(--font-plex-mono)" }}
            >
              Illustrative — dynamic social network with community structure and influential nodes.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
