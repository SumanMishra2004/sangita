import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { profile } from "@/data/profile";
import { academicTimeline } from "@/data/education";
import { awards } from "@/data/achievements";
import { responsibilities, institutionalContributions } from "@/data/responsibilities";
import { CircuitDiagram } from "@/components/scientific/CircuitDiagram";

export const metadata: Metadata = {
  title: "About",
  description:
    "Academic biography of Dr. Sangita Dutta — Associate Professor at UEM Kolkata, Ph.D. from IIEST Shibpur, researching social networks, AI, and machine learning.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Biography"
        title="About Dr. Sangita Dutta"
        description="Associate Professor, researcher, and educator at the University of Engineering & Management, Kolkata."
      />

      {/* Biography */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[55fr_45fr]">
            <div className="space-y-5 max-w-[64ch]">
              {profile.about.map((para, i) => (
                <p
                  key={i}
                  className="text-[1.02rem] leading-[1.76] text-foreground/80"
                >
                  {para}
                </p>
              ))}
            </div>
            <aside>
              <div className="border border-border">
                <div className="border-b border-border bg-surface-blue px-6 py-4">
                  <h2
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.68rem] uppercase tracking-[0.18em] text-navy"
                  >
                    At a Glance
                  </h2>
                </div>
                <dl className="divide-y divide-border text-[0.88rem]">
                  {[
                    { label: "Designation", value: "Associate Professor" },
                    { label: "Department", value: profile.department },
                    { label: "Institution", value: profile.institution },
                    { label: "Languages", value: profile.languages },
                    { label: "Programming", value: profile.skills.languages },
                    { label: "Databases", value: profile.skills.databases },
                  ].map(({ label, value }) => (
                    <div key={label} className="px-6 py-4">
                      <dt
                        style={{ fontFamily: "var(--font-plex-mono)" }}
                        className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                      >
                        {label}
                      </dt>
                      <dd className="text-foreground/80">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Academic timeline */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <p className="eyebrow-bronze mb-4">Academic Journey</p>
          <h2 className="section-subheading mb-14">Education & milestones</h2>

          <ol className="relative border-l border-border pl-8 space-y-12">
            {academicTimeline.map((event) => (
              <li key={event.period} className="relative">
                <span className="absolute -left-[37px] top-1 size-[9px] rounded-full border-2 border-navy bg-white" aria-hidden />
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="block text-[0.68rem] text-bronze opacity-80 mb-2"
                >
                  {event.period}
                </span>
                <h3 className="font-serif text-[1.2rem] font-bold text-deep-navy leading-tight">
                  {event.title}
                </h3>
                <p className="mt-1 text-[0.9rem] text-steel">{event.place}</p>
                {event.items?.map((item) => (
                  <p key={item} className="mt-3 text-[0.88rem] italic text-muted leading-relaxed max-w-[56ch]">
                    {item}
                  </p>
                ))}
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Awards */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <p className="eyebrow-bronze mb-4">Recognition</p>
          <h2 className="section-subheading mb-10">Awards & scholarships</h2>
          <ul>
            {awards.map((award) => (
              <li
                key={`${award.year}-${award.title}`}
                className="grid grid-cols-[6rem_1fr] gap-6 border-t border-grid py-5"
              >
                <span
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.68rem] text-bronze opacity-80 pt-0.5"
                >
                  {award.year}
                </span>
                <div>
                  <p className="text-[0.98rem] font-medium text-deep-navy">{award.title}</p>
                  {award.detail && (
                    <p className="mt-1 text-[0.88rem] text-steel leading-relaxed">{award.detail}</p>
                  )}
                </div>
              </li>
            ))}
            <li className="border-t border-grid" />
          </ul>
        </div>
      </div>

      {/* Responsibilities */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <p className="eyebrow-bronze mb-4">Academic Service</p>
          <h2 className="section-subheading mb-10">Responsibilities & contributions</h2>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[55fr_45fr]">
            <ul>
              {responsibilities.map((r) => (
                <li
                  key={`${r.role}-${r.date}`}
                  className="border-t border-grid py-5 space-y-1"
                >
                  <p
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="text-[0.65rem] uppercase tracking-[0.12em] text-bronze opacity-80"
                  >
                    {r.date}
                  </p>
                  <p className="text-[0.98rem] font-medium text-deep-navy">{r.role}</p>
                  <p className="text-[0.9rem] text-steel">{r.event}</p>
                  {r.place && <p className="text-[0.85rem] text-muted">{r.place}</p>}
                  {r.detail && <p className="text-[0.85rem] text-muted">{r.detail}</p>}
                </li>
              ))}
              <li className="border-t border-grid" />
            </ul>

            {/* Institutional contributions */}
            <div className="space-y-6">
              {institutionalContributions.map((item) => (
                <div
                  key={item.title}
                  className="relative overflow-hidden border border-border bg-surface-blue p-6"
                >
                  <div className="pointer-events-none absolute inset-0 opacity-50">
                    <CircuitDiagram className="h-full w-full" />
                  </div>
                  <div className="relative z-10">
                    <p className="font-serif text-[1.1rem] font-bold text-deep-navy">{item.title}</p>
                    <p className="mt-0.5 text-[0.78rem] text-muted">{item.place}</p>
                    <p className="mt-3 text-[0.88rem] leading-relaxed text-steel">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
