import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { uemCourses, iiestTACourses } from "@/data/teaching";
import { supervision, institutionalContributions } from "@/data/responsibilities";

export const metadata: Metadata = {
  title: "Teaching",
  description:
    "Teaching experience of Dr. Sangita Dutta — courses at UEM Kolkata and teaching assistantship at IIEST Shibpur, plus research supervision and institutional contributions.",
  alternates: { canonical: "/teaching" },
};

export default function TeachingPage() {
  return (
    <>
      <PageHero
        eyebrow="Academic Practice"
        title="Teaching & Supervision"
        description="Undergraduate teaching at UEM Kolkata, teaching assistantship at IIEST Shibpur, and supervision of innovation and research work."
      />

      {/* UEM */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="mb-10 flex items-baseline justify-between flex-wrap gap-4">
            <div>
              <p className="eyebrow-bronze mb-2">2024 – Present</p>
              <h2 className="section-subheading">
                University of Engineering & Management, Kolkata
              </h2>
              <p className="mt-1 text-[0.88rem] text-muted">
                Faculty in CSE (IoT, CS, BT) Department — B.Tech. students
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-px bg-grid sm:grid-cols-2 lg:grid-cols-3">
            {uemCourses.map((entry) => (
              <div key={entry.semester} className="bg-white px-6 py-7">
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-4 opacity-80"
                >
                  {entry.semester}
                </p>
                <ul className="space-y-2.5">
                  {entry.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2 text-[0.9rem] text-foreground/80">
                      <span className="mt-2 block size-1 shrink-0 rounded-full bg-bronze opacity-50" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* IIEST */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <div className="mb-10">
            <p className="eyebrow-bronze mb-2">2018 – 2024</p>
            <h2 className="section-subheading">IIEST Shibpur</h2>
            <p className="mt-1 text-[0.88rem] text-muted">
              Teaching Assistant for B.Tech. students, as Research Scholar
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {iiestTACourses.map((entry) => (
              <div key={entry.period} className="border-t-2 border-navy/30 pt-5">
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze mb-3 opacity-80"
                >
                  {entry.period}
                </p>
                <ul className="space-y-2">
                  {entry.courses.map((course) => (
                    <li key={course} className="flex items-start gap-2 text-[0.9rem] text-foreground/80">
                      <span className="mt-2 block size-1 shrink-0 rounded-full bg-steel opacity-50" />
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Supervision */}
      <div className="w-full border-b border-border">
        <div className="page-shell py-16 lg:py-20">
          <p className="eyebrow-bronze mb-4">Research Supervision</p>
          <h2 className="section-subheading mb-10">Supervision & institutional contributions</h2>
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-[55fr_45fr]">
            <div>
              <ul className="relative border-l border-border pl-8 space-y-10">
                {supervision.map((s) => (
                  <li key={s.title} className="relative">
                    <span className="absolute -left-[37px] top-1 size-[9px] rounded-full border-2 border-navy bg-white" aria-hidden />
                    <p
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                      className="text-[0.65rem] uppercase tracking-[0.12em] text-bronze opacity-80 mb-2"
                    >
                      {s.period}
                    </p>
                    <h3 className="font-serif text-[1.1rem] font-bold text-deep-navy">{s.title}</h3>
                    <p className="text-[0.88rem] text-steel mt-0.5">{s.place}</p>
                    {s.items?.map((item) => (
                      <p key={item} className="mt-2 text-[0.88rem] text-muted leading-relaxed">{item}</p>
                    ))}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5">
              {institutionalContributions.map((item) => (
                <div key={item.title} className="border border-border bg-surface-blue p-6">
                  <p className="font-serif text-[1.1rem] font-bold text-deep-navy">{item.title}</p>
                  <p className="mt-0.5 text-[0.78rem] text-muted">{item.place}</p>
                  <p className="mt-3 text-[0.88rem] leading-relaxed text-steel">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
