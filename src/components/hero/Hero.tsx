"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/profile";
import { siteConfig } from "@/lib/constants";
import { CircuitWide, CircuitTall } from "@/components/scientific/CircuitDiagram";
import { MathAnnotationHero, MathScatterTall } from "@/components/scientific/MathAnnotations";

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
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

// Desktop photo mask: a left fade (ends before the podium edge) intersected with
// a short bottom fade, so the left and bottom edges both melt into the page.
const leftFade =
  "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.1) 6%, rgba(0,0,0,0.35) 13%, rgba(0,0,0,0.7) 22%, rgba(0,0,0,0.92) 31%, #000 40%)";
const bottomFade =
  "linear-gradient(to top, transparent 0%, rgba(0,0,0,0.3) 5%, rgba(0,0,0,0.65) 11%, rgba(0,0,0,0.9) 18%, #000 25%)";
const photoMask = {
  WebkitMaskImage: `${leftFade}, ${bottomFade}`,
  maskImage: `${leftFade}, ${bottomFade}`,
  WebkitMaskComposite: "source-in",
  maskComposite: "intersect",
} as React.CSSProperties;

const credentials = [
  { period: "2019–2026", label: "Ph.D.", sub: "IIEST Shibpur" },
  { period: "2017–2019", label: "M.Tech.", sub: "IIEST Shibpur" },
  { period: "2012–2016", label: "B.Tech.", sub: "MAKAUT" },
  { period: "2017", label: "GATE 594", sub: "Score" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-74px)] w-full flex-col overflow-x-hidden border-b border-border">
      {/* ── Full-section background decorations ── */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* Circuit across the top */}
        <CircuitWide className="absolute left-0 top-0 h-56 w-full opacity-90" />
        {/* Circuit across the bottom */}
        <CircuitWide className="absolute bottom-0 left-0 h-44 w-full rotate-180 opacity-70" />
        {/* Tall circuit on the far left edge */}
        <CircuitTall className="absolute left-0 top-0 h-full w-40 opacity-80" />
        {/* Math equations scattered over the left column */}
        <MathAnnotationHero className="absolute left-0 top-20 h-80 w-96 opacity-90" />
        {/* More equations bottom-right of the content area */}
        <MathScatterTall className="absolute bottom-0 right-[42%] h-72 w-56 opacity-80 lg:right-[44%]" />
      </div>
      {/* Mobile / tablet image banner (hidden on lg+) */}
      <div className="relative h-64 w-full overflow-hidden sm:h-72 md:h-80 lg:hidden">
        <div
          className="absolute inset-0"
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, #000 50%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.3) 86%, transparent 100%)",
            maskImage:
              "linear-gradient(to bottom, #000 50%, rgba(0,0,0,0.7) 70%, rgba(0,0,0,0.3) 86%, transparent 100%)",
          }}
        >
          <Image
            src={profile.photo}
            alt={profile.photoAlt}
            fill
            priority
            className="object-cover object-[30%_12%]"
            sizes="100vw"
          />
        </div>
      </div>

      {/* Main hero grid */}
      <div className="page-shell relative z-10 grid w-full flex-1 grid-cols-1 gap-0 lg:grid-cols-[58fr_42fr]">
        {/* ── Left column ── */}
        <div className="flex min-w-0 flex-col justify-center py-10 sm:py-12 lg:py-14 xl:py-16 lg:pr-12 xl:pr-16">
          <FadeUp delay={0.05}>
            <p className="eyebrow mb-4 sm:mb-5">Academician / Researcher / Educator</p>
          </FadeUp>

          <FadeUp delay={0.12}>
            {/* Scales with viewport but is capped so it never overflows the column */}
            <h1
              className="hero-title text-balance leading-[1.05]"
              style={{ fontSize: "clamp(2rem, 4.6vw, 4rem)" }}
            >
              Dr. Sangita Dutta
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="mt-4 text-[0.88rem] leading-relaxed text-steel sm:mt-5 sm:text-[0.95rem]">
              {profile.designation}
              <span className="mx-2 text-border">·</span>
              {profile.department}
              <br />
              {profile.institution}
            </p>
          </FadeUp>

          <FadeUp delay={0.28}>
            {/* Short intro: mobile only */}
            <p className="mt-6 text-[0.92rem] leading-[1.65] text-foreground/80 sm:hidden">
              My research explores social networks, artificial intelligence, and
              machine learning to understand complex real-world problems.
            </p>
            {/* Full intro: sm and up */}
            <p className="mt-5 hidden max-w-[52ch] text-[0.95rem] leading-[1.72] text-foreground/80 sm:block md:text-[1.02rem] lg:text-[1.05rem]">
              My research explores the dynamics of connected systems, the influence
              of individual behaviour, and the computational models that help us
              understand collective intelligence. Through interdisciplinary research
              in social networks, artificial intelligence, and machine learning, I
              work towards developing analytical approaches to complex real-world
              problems.
            </p>
            <p className="mt-4 hidden max-w-[48ch] text-[0.9rem] leading-relaxed text-steel sm:block sm:text-[0.95rem]">
              Alongside research, I am committed to academic teaching, research
              supervision, and mentoring emerging innovators.
            </p>
          </FadeUp>

          <FadeUp delay={0.36}>
            {/* Stacks full-width on phones, inline from sm */}
            <div className="mt-7 flex flex-col gap-4 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8">
              <Link href="/publications" className="cta-primary w-full justify-center sm:w-auto">
                Explore My Research
                <ArrowRight className="size-4" />
              </Link>
              <Link href="/publications" className="cta-text">
                Browse Publications
                <ArrowRight className="size-4" />
              </Link>
              <a href={siteConfig.cvPath} download className="cta-muted inline-flex">
                Download Curriculum Vitae
                <ArrowDown className="size-4" />
              </a>
            </div>
          </FadeUp>

          {/* Contact row */}
          <FadeUp delay={0.44}>
            <div className="mt-6 flex flex-col gap-2 border-t border-grid pt-5 text-[0.8rem] text-muted sm:flex-row sm:flex-wrap sm:gap-x-6 sm:text-[0.85rem]">
              <a href={`mailto:${siteConfig.email}`} className="cta-muted break-all">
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

        {/* ── Right column (lg+): photo fades into the page with a mask (no white overlay) ── */}
        <div className="relative hidden overflow-hidden lg:block">
          <div
            className="absolute inset-0"
            style={photoMask}
          >
            <Image
              src={profile.photo}
              alt={profile.photoAlt}
              fill
              priority
              className="object-cover object-[30%_8%]"
              sizes="42vw"
            />
          </div>

          {/* Caption chip, top right (readable over the white slide) */}
          <p
            style={{ fontFamily: "var(--font-plex-mono)" }}
            className="absolute right-5 top-5 z-10 bg-deep-navy/75 px-3 py-1.5 text-[0.62rem] uppercase tracking-[0.18em] text-white backdrop-blur-sm"
          >
            Marina Bay Sands · Singapore
          </p>
        </div>
      </div>

      {/* ── Credential strip ── */}
      <div className="section-rule relative z-10" />
      <div className="page-shell relative z-10 w-full">
        <dl className="grid grid-cols-2 gap-px bg-grid sm:grid-cols-4">
          {credentials.map((item) => (
            <div key={item.label} className="bg-white px-4 py-5 sm:px-6 sm:py-6">
              <dt>
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="block text-[0.62rem] uppercase tracking-[0.14em] text-bronze opacity-80 sm:text-[0.65rem]"
                >
                  {item.period}
                </span>
                <span className="mt-1 block font-serif text-[1.2rem] font-bold leading-tight text-deep-navy sm:text-[1.4rem]">
                  {item.label}
                </span>
              </dt>
              <dd className="mt-0.5 text-[0.78rem] text-muted sm:text-[0.8rem]">{item.sub}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}