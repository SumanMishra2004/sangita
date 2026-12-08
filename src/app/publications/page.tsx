import type { Metadata } from "next";
import { PageHero } from "@/components/shared/PageHero";
import { PublicationList } from "@/components/publications/PublicationList";
import { publicationsByType } from "@/data/publications";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Complete publication record of Dr. Sangita Dutta — 9 journal articles, 23 conference proceedings, and 2 book chapters, with DOIs and accurate publication statuses.",
  alternates: { canonical: "/publications" },
};

export default function PublicationsPage() {
  const { journal, conference, chapter } = publicationsByType;

  return (
    <>
      <PageHero
        eyebrow="Research Record"
        title="Publications"
        description="The complete publication record, transcribed from the author's curriculum vitae. Statuses are preserved exactly: published, accepted, conditionally accepted, revision submitted, or communicated."
      />

      <div className="w-full">
        <div className="page-shell py-10 lg:py-14">
          {/* Stats strip */}
          <div className="mb-10 grid grid-cols-3 gap-px bg-grid border border-border">
            {[
              { n: journal.length, label: "Journal Articles" },
              { n: conference.length, label: "Conference Proceedings" },
              { n: chapter.length, label: "Books & Chapters" },
            ].map(({ n, label }) => (
              <div key={label} className="bg-white px-6 py-5">
                <p
                  className="font-serif text-[2rem] font-bold text-deep-navy leading-none"
                >
                  {n}
                </p>
                <p
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="mt-1 text-[0.65rem] uppercase tracking-[0.14em] text-muted"
                >
                  {label}
                </p>
              </div>
            ))}
          </div>

          <PublicationList />
        </div>
      </div>
    </>
  );
}
