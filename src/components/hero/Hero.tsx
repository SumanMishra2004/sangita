"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";
import { NetworkGraph } from "@/components/scientific/NetworkGraph";
import { MathAnnotationHero } from "@/components/scientific/MathAnnotations";

const ease = [0.21, 0.47, 0.32, 0.98] as const;

function FadeUp({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

export function Hero() {
  return (
    <section className="w-full border-b border-border">
      {/* Main hero grid */}
      <div className="page-shell grid min-h-[calc(100vh-74px)] grid-cols-1 gap-0 lg:grid-cols-[62fr_38fr]">

        {/* ── Left column ── */}
        <div className="flex flex-col justify-center py-16 lg:py-20 lg:pr-16">
          <FadeUp delay={0.05}>
            <p className="eyebrow mb-6">Academician / Researcher / Educator</p>
          </FadeUp>

          <FadeUp delay={0.12}>
            <h1 className="hero-title">
              Dr. Sangita
              <br />
              Dutta
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-steel">
              {profile.designation}
              <span className="mx-2 text-border">·</span>
              {profile.department}
              <br />
              {profile.institution}
            </p>
          </FadeUp>

          <FadeUp delay={0.28}>
            <p className="mt-7 max-w-[52ch] text-[1.05rem] leading-[1.72] text-foreground/80">
              My research explores the dynamics of connected systems, the influence
              of individual behaviour, and the computational models that help us
              understand collective intelligence. Through interdisciplinary research
              in social networks, artificial intelligence, and machine learning, I
              work towards developing analytical approaches to complex real-world
              problems.
            </p>
            <p className="mt-4 max-w-[48ch] text-[0.95rem] leading-relaxed text-steel">
              Alongside research, I am committed to academic teaching, research
              supervision, and mentoring emerging innovators.
            </p>
          </FadeUp>

          <FadeUp delay={0.36}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <Link href="/research" className="cta-primary">
                Explore My Research
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/publications" className="cta-text">
                Browse Publications
                <ArrowRight className="size-4" />
              </Link>
              <a href={siteConfig.cvPath} download className="cta-muted">
                Download Curriculum Vitae
                <ArrowDown className="size-4" />
              </a>
            </div>
          </FadeUp>

          {/* Contact row */}
          <FadeUp delay={0.44}>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-grid pt-6 text-[0.85rem] text-muted">
              <a href={`mailto:${siteConfig.email}`} className="cta-muted">
                {siteConfig.email}
              </a>
              <a
                href={siteConfig.linkedin.url}
                target="_blank"
                rel="noopener noreferrer"
                className="cta-muted"
              >
                LinkedIn — {siteConfig.linkedin.label}
              </a>
            </div>
          </FadeUp>
        </div>

        {/* ── Right column ── */}
        <div className="relative hidden lg:flex flex-col items-center justify-center border-l border-border py-16 pl-10 overflow-hidden">
          {/* Scientific background layer */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <div className="absolute inset-0 opacity-100">
              <NetworkGraph animated opacity={0.22} />
            </div>
            <div className="absolute inset-0">
              <MathAnnotationHero />
            </div>
          </div>

          {/* Portrait */}
          <div className="relative z-10 w-full max-w-[300px]">
            <figure>
              <div className="bg-surface-blue">
                <Image
                  src={profile.photo}
                  alt={profile.photoAlt}
                  width={800}
                  height={1000}
                  priority
                  className="h-auto w-full object-cover"
                  sizes="300px"
                />
              </div>
              <figcaption className="mt-3 text-[0.75rem] text-muted">
                <span className="eyebrow">Associate Professor</span>
                <br />
                UEM Kolkata, India
              </figcaption>
            </figure>
          </div>

          {/* Location tag */}
          <div
            className="absolute bottom-10 right-6 z-10 text-right"
            aria-hidden="true"
          >
            <p
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.2em] text-muted opacity-50"
            >
              Kolkata, India
            </p>
          </div>
        </div>
      </div>

      {/* ── Credential strip ── */}
      <div className="section-rule" />
      <div className="page-shell">
        <dl className="grid grid-cols-2 gap-px bg-grid sm:grid-cols-4">
          {[
            { period: "2019–2026", label: "Ph.D.", sub: "IIEST Shibpur" },
            { period: "2017–2019", label: "M.Tech.", sub: "Computer Science" },
            { period: "2012–2016", label: "B.Tech.", sub: "Computer Science" },
            { period: "2017", label: "GATE 594", sub: "Score" },
          ].map((item) => (
            <div key={item.label} className="bg-white px-6 py-6">
              <dt>
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="block text-[0.65rem] tracking-[0.14em] uppercase text-bronze opacity-80"
                >
                  {item.period}
                </span>
                <span className="mt-1 block font-serif text-[1.4rem] font-bold leading-tight text-deep-navy">
                  {item.label}
                </span>
              </dt>
              <dd className="mt-0.5 text-[0.8rem] text-muted">{item.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
