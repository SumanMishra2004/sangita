import Link from "next/link";
import { ArrowRight, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { academicHighlights } from "@/data/education";
import { FadeIn } from "@/components/shared/FadeIn";

export function ResearchOverview() {
  return (
    <section className="border-b border-border">
      <div className="container-page py-14 md:py-20">
        <FadeIn>
          <SectionHeading
            eyebrow="Academic Highlights"
            title="A grounded academic record"
          />
        </FadeIn>

        <FadeIn delay={0.1}>
          <dl className="mt-10 grid grid-cols-2 gap-px border border-border bg-border lg:grid-cols-4">
            {academicHighlights.map((item) => (
              <div key={item.label} className="bg-surface px-6 py-8 text-center">
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-serif text-3xl font-bold text-primary-dark md:text-4xl">
                    {item.value}
                  </span>
                  <span className="mt-2 block text-xs uppercase tracking-wider text-muted">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="mt-10 grid gap-8 border-t border-border pt-10 md:grid-cols-[1.2fr_0.8fr]">
            <div>
              <h3 className="font-sans text-lg font-semibold text-primary-dark">
                Research focus
              </h3>
              <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-muted">
                Dr. Dutta’s research examines dynamic real-world social
                networks — from behavioural modelling and influence-aware
                analysis to large-scale group decision-making — and applies
                artificial intelligence, machine learning, and deep learning
                across healthcare, vision, and language tasks.
              </p>
              <Link
                href="/publications"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary underline-offset-4 hover:underline"
              >
                Research areas and publications
                <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="border-l border-border pl-6 md:border-l md:pl-8">
              <div className="flex items-center gap-2 text-primary">
                <GraduationCap className="size-5" />
                <p className="font-sans text-sm font-semibold">
                  Doctoral Thesis
                </p>
              </div>
              <p className="mt-3 text-sm italic leading-relaxed text-muted">
                “Influence Aware Analysis of Dynamic Real-World Social
                Networks: From Behavioural Modelling to Large Scale Group
                Decision Making” — IIEST Shibpur, 2019–2026.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
