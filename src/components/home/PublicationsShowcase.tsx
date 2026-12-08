"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { publications, doiUrl } from "@/data/publications";
import type { PublicationStatus } from "@/types";
import { MathScatterWide } from "@/components/scientific/MathAnnotations";
import { CircuitWide } from "@/components/scientific/CircuitDiagram";

const FEATURED_IDS = ["j2", "j3", "j8", "j7", "c20", "j1"];

const STATUS_LABEL: Record<PublicationStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  "conditionally-accepted": "Conditionally Accepted",
  "revision-submitted": "Revision Submitted",
  communicated: "Communicated",
};

const TYPE_LABEL: Record<string, string> = {
  journal: "Journal Article",
  conference: "Conference Paper",
  chapter: "Book Chapter",
};

export function PublicationsShowcase() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const featured = FEATURED_IDS.map((id) =>
    publications.find((p) => p.id === id),
  ).filter(Boolean) as typeof publications;

  return (
    <section ref={ref} className="relative w-full border-b border-border py-24 lg:py-32 overflow-hidden">
      {/* Background decorations */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <MathScatterWide className="absolute inset-0 h-full w-full" />
        <CircuitWide className="absolute bottom-0 left-0 h-1/2 w-full" />
      </div>
      <div className="page-shell relative z-10">
        {/* Header */}
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-[55fr_45fr]">
          <div>
            <motion.p
              className="eyebrow-bronze mb-4"
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5 }}
            >
              04 / Selected Publications
            </motion.p>
            <motion.h2
              className="section-heading"
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.08 }}
            >
              Contributions to research
              <br />
              and scientific literature.
            </motion.h2>
          </div>
          <motion.p
            className="text-[0.98rem] leading-relaxed text-steel self-end max-w-[46ch]"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            Research publications reflect ongoing contributions to computational
            intelligence, social network science, machine learning, and
            interdisciplinary applications.
          </motion.p>
        </div>

        {/* Publication list */}
        <ol>
          {featured.map((p, i) => (
            <motion.li
              key={p.id}
              className="border-t border-grid py-7"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.42, delay: 0.1 + i * 0.065 }}
            >
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-[6rem_1fr]">
                {/* Year + type column */}
                <div
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="lg:pt-1"
                >
                  <span className="block text-[0.68rem] text-bronze opacity-80">
                    {p.year}
                  </span>
                  <span className="block mt-0.5 text-[0.6rem] uppercase tracking-[0.12em] text-muted">
                    {TYPE_LABEL[p.type]}
                  </span>
                </div>

                {/* Main content */}
                <div>
                  <h3 className="font-sans text-[1.05rem] font-semibold leading-snug text-deep-navy">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[0.88rem] text-muted">{p.authors}</p>
                  <p className="mt-1 text-[0.88rem] italic text-steel">
                    {p.venue}
                    {p.volume ? `, ${p.volume}` : ""}.
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <span
                      className={`text-[0.72rem] font-medium uppercase tracking-wider ${
                        p.status === "published" ? "text-navy" : "text-bronze"
                      }`}
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                    >
                      {STATUS_LABEL[p.status]}
                    </span>
                    {p.doi && (
                      <a
                        href={doiUrl(p.doi)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cta-text text-[0.82rem]"
                      >
                        DOI: {p.doi}
                        <ExternalLink className="size-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
          <li className="border-t border-grid" />
        </ol>

        {/* CTA */}
        <div className="mt-10">
          <Link href="/publications" className="cta-text">
            Explore All 34 Publications
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
