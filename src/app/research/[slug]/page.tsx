import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getResearchArea, researchAreas } from "@/data/research";
import { publications, doiUrl } from "@/data/publications";
import { researchProjects } from "@/data/projects";

const relatedTerms: Record<string, string[]> = {
  "social-network-analysis": ["social network", "echo chamber", "complex social"],
  "influence-aware-modelling": ["influence", "influential node"],
  "opinion-dynamics": ["opinion", "polarization", "propaganda", "stance"],
  "large-scale-group-decision-making": ["group decision", "consensus"],
  "artificial-intelligence-and-machine-learning": ["machine learning", "prediction", "alzheimer", "diabetes", "predictive"],
  "deep-learning": ["deep learning", "lstm", "yolov8", "recurrent", "capsule", "siamese"],
  "natural-language-processing": ["nlp", "sentiment", "stance", "discourse", "twitter", "youtube"],
  "explainable-ai": ["explainable", "interpretable", "glass-box", "transparency", "grad-cam", "attention for transparency"],
  "computer-vision": ["detection", "mammographic", "handwritten", "vision", "face verification", "video", "tea leaf"],
  "complex-networks": ["complex network", "covid-19", "hotspots", "wifi"],
};

const projectKeywords: Record<string, string[]> = {
  "artificial-intelligence-and-machine-learning": ["Machine Learning", "Predictive Maintenance", "Healthcare AI"],
  "deep-learning": ["Deep Learning", "Edge Computing"],
  "natural-language-processing": ["Natural Language Processing"],
  "explainable-ai": ["Explainable AI"],
  "computer-vision": ["Computer Vision"],
  "complex-networks": ["Network Security"],
};

export function generateStaticParams() {
  return researchAreas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getResearchArea(slug);
  if (!area) return {};
  return {
    title: area.title,
    description: area.summary,
    alternates: { canonical: `/research/${area.slug}` },
  };
}

export default async function ResearchAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getResearchArea(slug);
  if (!area) notFound();

  const terms = relatedTerms[area.slug] ?? [];
  const related = publications
    .filter((p) => terms.some((t) => p.title.toLowerCase().includes(t.toLowerCase())))
    .sort((a, b) => b.year - a.year)
    .slice(0, 8);

  const projectTerms = projectKeywords[area.slug] ?? [];
  const projects = researchProjects.filter((p) =>
    projectTerms.some((t) => p.category.includes(t)),
  );

  return (
    <div className="w-full">
      <div className="page-shell py-16 lg:py-20">
        <Link
          href="/research"
          className="cta-muted mb-8 inline-flex"
        >
          <ArrowLeft className="size-4" />
          All research areas
        </Link>

        <header className="mt-6 max-w-[64ch]">
          <p className="eyebrow-bronze mb-3">Research Area</p>
          <h1 className="section-heading">{area.title}</h1>
          <p className="mt-5 text-[1.02rem] leading-[1.76] text-foreground/80">
            {area.description}
          </p>
        </header>

        {related.length > 0 && (
          <section aria-labelledby="related-pubs" className="mt-14">
            <h2
              id="related-pubs"
              className="font-sans text-[0.72rem] uppercase tracking-[0.18em] text-muted mb-6"
            >
              Related publications
            </h2>
            <ol>
              {related.map((p, i) => (
                <li key={p.id} className="border-t border-grid py-5">
                  <div className="grid grid-cols-1 gap-2 md:grid-cols-[4rem_1fr]">
                    <span
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                      className="text-[0.68rem] text-bronze opacity-70"
                    >
                      {String(i + 1).padStart(2, "0")} / {p.year}
                    </span>
                    <div>
                      <p className="text-[0.98rem] font-medium leading-snug text-deep-navy">
                        {p.title}
                      </p>
                      <p className="mt-1 text-[0.85rem] text-muted">{p.authors}</p>
                      <p className="mt-0.5 text-[0.85rem] italic text-steel">{p.venue}.</p>
                      {p.doi && (
                        <a
                          href={doiUrl(p.doi)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cta-text mt-1.5 text-[0.82rem]"
                        >
                          DOI: {p.doi} <ExternalLink className="size-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              ))}
              <li className="border-t border-grid" />
            </ol>
            <Link href="/publications" className="cta-text mt-6 inline-flex text-[0.88rem]">
              Browse the full publication record
            </Link>
          </section>
        )}

        {projects.length > 0 && (
          <section aria-labelledby="related-projects" className="mt-14">
            <h2
              id="related-projects"
              className="font-sans text-[0.72rem] uppercase tracking-[0.18em] text-muted mb-6"
            >
              Related supervised projects
            </h2>
            <ul>
              {projects.map((project) => (
                <li key={project.slug} className="border-t border-grid py-5">
                  <p className="text-[0.98rem] font-medium text-deep-navy">{project.name}</p>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-steel">{project.description}</p>
                  <p
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="mt-1.5 text-[0.65rem] uppercase tracking-[0.12em] text-bronze opacity-80"
                  >
                    {project.category}
                  </p>
                </li>
              ))}
              <li className="border-t border-grid" />
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
