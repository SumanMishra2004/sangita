import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, researchProjects } from "@/data/projects";

export function generateStaticParams() {
  return researchProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: project.href },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = researchProjects.findIndex((p) => p.slug === slug);
  const prev = idx > 0 ? researchProjects[idx - 1] : null;
  const next = idx < researchProjects.length - 1 ? researchProjects[idx + 1] : null;

  return (
    <div className="w-full">
      <div className="page-shell py-16 lg:py-20">
        {/* Back */}
        <Link href="/projects" className="cta-muted mb-10 inline-flex">
          <ArrowLeft className="size-4" />
          All projects
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-border pb-10">
          <span
            style={{ fontFamily: "var(--font-plex-mono)" }}
            className="block text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-4"
          >
            {String(idx + 1).padStart(2, "0")} / Research Project
          </span>
          <h1 className="section-heading">{project.name}</h1>
          <p
            style={{ fontFamily: "var(--font-plex-mono)" }}
            className="mt-4 text-[0.68rem] uppercase tracking-[0.14em] text-muted"
          >
            {project.category}
          </p>
        </header>

        {/* Description */}
        <div className="mt-10 max-w-[64ch]">
          <p className="text-[1.05rem] leading-[1.76] text-foreground/80">
            {project.description}
          </p>
          <p className="mt-5 text-[0.9rem] leading-relaxed text-muted">
            Project supervised at the IEDC Lab, Dept. of CSE (IoT, CS & BT),
            UEM Kolkata. Implementation details, datasets, and outcomes will be
            added as they are documented.
          </p>
        </div>

        {/* Meta */}
        <div className="mt-10 border border-border bg-surface-blue p-6 inline-block">
          <dl className="space-y-4 text-[0.88rem]">
            <div>
              <dt
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
              >
                Supervisor
              </dt>
              <dd className="text-foreground/80">Dr. Sangita Dutta</dd>
            </div>
            <div>
              <dt
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
              >
                Lab
              </dt>
              <dd className="text-foreground/80">IEDC Lab, UEM Kolkata</dd>
            </div>
            <div>
              <dt
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
              >
                Research category
              </dt>
              <dd className="text-foreground/80">{project.category}</dd>
            </div>
          </dl>
        </div>

        {/* Prev / Next */}
        <nav
          aria-label="Project navigation"
          className="mt-16 grid grid-cols-1 gap-px border-t border-border pt-8 sm:grid-cols-2"
        >
          {prev ? (
            <Link href={prev.href} className="group flex flex-col gap-1 py-4 pr-8">
              <span
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted"
              >
                <ArrowLeft className="size-3" />
                Previous project
              </span>
              <span className="text-[0.98rem] font-medium text-deep-navy group-hover:text-navy transition-colors">
                {prev.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
          {next ? (
            <Link
              href={next.href}
              className="group flex flex-col items-end gap-1 py-4 pl-8 border-l border-grid"
            >
              <span
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="flex items-center gap-1.5 text-[0.65rem] uppercase tracking-[0.14em] text-muted"
              >
                Next project
                <ArrowRight className="size-3" />
              </span>
              <span className="text-[0.98rem] font-medium text-deep-navy group-hover:text-navy transition-colors">
                {next.name}
              </span>
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </div>
    </div>
  );
}
