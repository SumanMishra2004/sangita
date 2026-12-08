import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { researchProjects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Research Projects",
  description:
    "Research and innovation projects supervised by Dr. Sangita Dutta at the IEDC Lab, UEM Kolkata — AlzDetect, EDGE-GUARD, FameBot, PhishShield, Wiscan, and more.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Research & Innovation"
        title="Research Projects"
        description="Innovation and research projects supervised at the IEDC Lab, Dept. of CSE (IoT, CS & BT), UEM Kolkata, in Artificial Intelligence, NLP, Large Language Models, and Computer Vision."
      />

      <div className="w-full">
        <div className="page-shell py-16 lg:py-20">
          <ol>
            {researchProjects.map((project, i) => (
              <li
                key={project.slug}
                className="grid grid-cols-1 gap-5 border-t border-grid py-10 md:grid-cols-[6rem_1fr] lg:grid-cols-[6rem_2fr_3fr]"
              >
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[1.6rem] font-bold text-bronze opacity-60 leading-none"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-serif text-[1.4rem] font-bold text-deep-navy leading-tight">
                    {project.name}
                  </h2>
                  <p
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="mt-2 text-[0.65rem] uppercase tracking-[0.14em] text-muted"
                  >
                    {project.category}
                  </p>
                </div>
                <p className="text-[0.98rem] leading-relaxed text-steel">
                  {project.description}
                </p>
              </li>
            ))}
            <li className="border-t border-grid" />
          </ol>

          <p className="mt-10 max-w-[60ch] text-[0.88rem] leading-relaxed text-muted">
            Project entries preserve the descriptions recorded in the supervisor's
            curriculum vitae. Implementation details, datasets, and outcomes are
            not stated here and will be added as they are documented.
          </p>
        </div>
      </div>
    </>
  );
}
