"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { academicTimeline } from "@/data/education";
import { CircuitTall } from "@/components/scientific/CircuitDiagram";
import { MathScatterTall } from "@/components/scientific/MathAnnotations";

export function AcademicTimeline() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative w-full border-b border-border py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <MathScatterTall className="absolute right-0 top-0 h-full w-64 opacity-80" />
        <CircuitTall className="absolute left-0 top-0 h-full w-40 opacity-80" />
      </div>
      <div className="page-shell relative z-10">
        <motion.p
          className="eyebrow-bronze mb-4"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          05 / Academic Journey
        </motion.p>
        <motion.h2
          className="section-heading mb-16"
          initial={{ opacity: 0, y: 14 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
        >
          A journey shaped by research
          <br />
          and education.
        </motion.h2>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Horizontal spine */}
            <div className="absolute top-[18px] left-0 right-0 h-px bg-border" aria-hidden />

            <div
              className="grid gap-0"
              style={{ gridTemplateColumns: `repeat(${academicTimeline.length}, 1fr)` }}
            >
              {academicTimeline.map((event, i) => (
                <motion.div
                  key={event.period}
                  className="relative pt-10 pr-10"
                  initial={{ opacity: 0, y: 12 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
                >
                  {/* Tick mark */}
                  <span
                    className="absolute top-[14px] left-0 size-[9px] rounded-full border-2 border-navy bg-white"
                    aria-hidden
                  />
                  <span
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="block text-[0.68rem] text-bronze opacity-80 mb-3"
                  >
                    {event.period}
                  </span>
                  <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy leading-tight">
                    {event.title}
                  </h3>
                  <p className="mt-1.5 text-[0.85rem] text-steel leading-relaxed">
                    {event.place}
                  </p>
                  {event.items?.map((item) => (
                    <p key={item} className="mt-3 text-[0.82rem] italic text-muted leading-relaxed">
                      {item}
                    </p>
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile: vertical timeline */}
        <div className="md:hidden">
          <ol className="relative border-l border-border pl-6 space-y-10">
            {academicTimeline.map((event, i) => (
              <motion.li
                key={event.period}
                className="relative"
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.1 }}
              >
                <span
                  className="absolute -left-[31px] top-1 size-[9px] rounded-full border-2 border-navy bg-white"
                  aria-hidden
                />
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="block text-[0.68rem] text-bronze opacity-80 mb-2"
                >
                  {event.period}
                </span>
                <h3 className="font-serif text-[1.05rem] font-bold text-deep-navy">
                  {event.title}
                </h3>
                <p className="mt-1 text-[0.88rem] text-steel">{event.place}</p>
                {event.items?.map((item) => (
                  <p key={item} className="mt-2 text-[0.82rem] italic text-muted leading-relaxed">
                    {item}
                  </p>
                ))}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
