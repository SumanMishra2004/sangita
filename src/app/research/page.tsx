import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { researchAreas } from "@/data/research";
import { researchProjects } from "@/data/projects";
import { MathAnnotationSection } from "@/components/scientific/MathAnnotations";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Research areas of Dr. Sangita Dutta: social network analysis, influence-aware modelling, opinion dynamics, large-scale group decision-making, AI, deep learning, NLP, explainable AI, computer vision, and complex networks.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Research Programme"
        title="Research"
        description="Connecting network science with decision theory and applied machine learning — from behavioural modelling of dynamic social networks to consensus mechanisms for large-scale group decision-making."
      />

      {/* Research philosophy */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[60fr_40fr]">
            <div className="space-y-5 max-w-[64ch]">
              <p className="text-[1.02rem] leading-[1.76] text-foreground/80">
                The core of the research programme is the doctoral thesis,{" "}
                <span className="italic">
                  "Influence Aware Analysis of Dynamic Real-World Social Networks:
                  From Behavioural Modelling to Large Scale Group Decision Making"
                </span>{" "}
                (IIEST Shibpur, 2019–2026). This work develops methods for
                influence-aware analysis of dynamic social systems and connects
                them to large-scale group decision-making.
              </p>
              <p className="text-[1.02rem] leading-[1.76] text-foreground/80">
                Research extends across ten interconnected domains: from social
                network analysis and influence propagation to artificial intelligence,
                deep learning, natural language processing, computer vision, and
                complex networks.
              </p>
              <div className="pt-4">
                <Link href="/publications" className="cta-text">
                  View full publication record
                  <ArrowRight className="size-4" />
                </Link>
              </div>
            </div>
            <div className="relative h-60 lg:h-auto">
              <MathAnnotationSection />
            </div>
          </div>
        </div>
      </div>

      {/* Research domains */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <p className="eyebrow-bronze mb-4">Areas of Interest</p>
          <h2 className="section-subheading mb-10">Research domains</h2>
          <ul>
            {researchAreas.map((area, i) => (
              <li key={area.slug}>
                <Link
                  href={`/research/${area.slug}`}
                  className="group grid grid-cols-1 gap-4 border-t border-grid py-6 transition-colors hover:bg-surface md:grid-cols-[6rem_2fr_3fr_2rem]"
                >
                  <span
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.68rem] text-bronze opacity-80 pt-1"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy group-hover:text-navy transition-colors">
                    {area.title}
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-steel">
                    {area.summary}
                  </p>
                  <ArrowRight className="size-4 text-muted opacity-0 group-hover:opacity-100 transition-opacity mt-1 justify-self-end" />
                </Link>
              </li>
            ))}
            <li className="border-t border-grid" />
          </ul>
        </div>
      </div>

      {/* Projects */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="mb-10 flex items-baseline justify-between">
            <div>
              <p className="eyebrow-bronze mb-4">Applied Work</p>
              <h2 className="section-subheading">Research projects</h2>
            </div>
            <Link href="/projects" className="cta-text hidden sm:flex">
              All projects <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-px bg-grid md:grid-cols-2 lg:grid-cols-3">
            {researchProjects.map((project, i) => (
              <article key={project.slug} className="bg-white px-6 py-7">
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.65rem] text-bronze opacity-80"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-serif text-[1.1rem] font-bold text-deep-navy leading-tight">
                  {project.name}
                </h3>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-steel">
                  {project.description}
                </p>
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="mt-3 text-[0.65rem] uppercase tracking-[0.12em] text-muted"
                >
                  {project.category}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
