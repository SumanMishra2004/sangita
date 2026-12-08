"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { researchProjects } from "@/data/projects";
import { CircuitWide } from "@/components/scientific/CircuitDiagram";
import { MathScatterWide } from "@/components/scientific/MathAnnotations";

export function ProjectsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="relative w-full border-b border-border py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <MathScatterWide className="absolute inset-0 h-full w-full" />
        <CircuitWide className="absolute bottom-0 left-0 h-56 w-full opacity-80" />
      </div>
      <div className="page-shell relative z-10">
        <div className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <motion.p
              className="eyebrow-bronze mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              03 / Research Projects
            </motion.p>
            <motion.h2
              className="section-heading max-w-[16ch]"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              From theoretical exploration to applied research.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Link href="/projects" className="cta-text">
              Explore All Projects
              <ArrowRight className="size-4" />
            </Link>
          </motion.div>
        </div>

        {/* Two-column project list */}
        <div className="grid grid-cols-1 gap-px bg-grid md:grid-cols-2">
          {researchProjects.map((project, i) => (
            <motion.article
              key={project.slug}
              className="bg-white px-6 py-8 lg:px-10 lg:py-10"
              initial={{ opacity: 0, y: 14 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
            >
              <span
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.68rem] text-bronze opacity-80"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-3 font-serif text-[1.35rem] font-bold leading-tight text-deep-navy">
                {project.name}
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-steel">
                {project.description}
              </p>
              <p
                className="mt-4 text-[0.72rem] uppercase tracking-[0.12em] text-muted"
                style={{ fontFamily: "var(--font-plex-mono)" }}
              >
                {project.category}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
