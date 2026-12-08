import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, ArrowRight } from "lucide-react";
import { getPublication, publications, doiUrl } from "@/data/publications";
import type { PublicationStatus, PublicationType } from "@/types";

export function generateStaticParams() {
  return publications.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const pub = getPublication(id);
  if (!pub) return {};
  return {
    title: pub.title,
    description: `${pub.authors}. ${pub.venue}, ${pub.year}.`,
    alternates: { canonical: pub.href },
  };
}

const STATUS_LABEL: Record<PublicationStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  "conditionally-accepted": "Conditionally Accepted",
  "revision-submitted": "Revision Submitted",
  communicated: "Communicated",
};

const TYPE_LABEL: Record<PublicationType, string> = {
  journal: "Journal Article",
  conference: "Conference Paper",
  chapter: "Book Chapter",
};

const STATUS_NOTE: Record<PublicationStatus, string> = {
  published: "This work has been published.",
  accepted: "This work has been accepted for publication.",
  "conditionally-accepted": "This work has been conditionally accepted and is pending final revision.",
  "revision-submitted": "A revision of this work has been submitted.",
  communicated: "This work has been communicated and is under review.",
};

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pub = getPublication(id);
  if (!pub) notFound();

  // Related: same type, same approximate year band, exclude self
  const related = publications
    .filter((p) => p.id !== pub.id && p.type === pub.type)
    .sort((a, b) => b.year - a.year)
    .slice(0, 4);

  return (
    <div className="w-full">
      <div className="page-shell py-16 lg:py-20">
        {/* Back */}
        <Link href="/publications" className="cta-muted mb-10 inline-flex">
          <ArrowLeft className="size-4" />
          All publications
        </Link>

        {/* Header */}
        <header className="mt-6 border-b border-border pb-10">
          <div className="flex flex-wrap items-center gap-4 mb-5">
            <span
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-bronze"
            >
              {TYPE_LABEL[pub.type]}
            </span>
            <span
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] uppercase tracking-[0.18em] text-muted"
            >
              {pub.year}
            </span>
            <span
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className={`text-[0.65rem] uppercase tracking-[0.18em] font-medium ${
                pub.status === "published" ? "text-navy" : "text-bronze"
              }`}
            >
              {STATUS_LABEL[pub.status]}
            </span>
          </div>

          <h1 className="section-heading max-w-[36ch] leading-tight">
            {pub.title}
          </h1>

          <p className="mt-5 text-[1rem] text-steel leading-relaxed">
            {pub.authors}
          </p>
        </header>

        {/* Bibliographic metadata */}
        <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-[55fr_45fr]">
          <dl className="space-y-6">
            <div>
              <dt
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
              >
                Venue
              </dt>
              <dd className="text-[0.98rem] text-foreground/80 italic">
                {pub.venue}
              </dd>
            </div>

            {pub.volume && (
              <div>
                <dt
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Volume / Pages
                </dt>
                <dd className="text-[0.98rem] text-foreground/80">
                  {pub.volume}
                  {pub.pages ? `, ${pub.pages}` : ""}
                </dd>
              </div>
            )}

            {pub.publisher && (
              <div>
                <dt
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Publisher
                </dt>
                <dd className="text-[0.98rem] text-foreground/80">{pub.publisher}</dd>
              </div>
            )}

            {pub.isbn && (
              <div>
                <dt
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                >
                  ISBN
                </dt>
                <dd
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.9rem] text-foreground/80"
                >
                  {pub.isbn}
                </dd>
              </div>
            )}

            {pub.paperId && (
              <div>
                <dt
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                >
                  Paper ID
                </dt>
                <dd
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.9rem] text-foreground/80"
                >
                  {pub.paperId}
                </dd>
              </div>
            )}

            {pub.doi && (
              <div>
                <dt
                  style={{ fontFamily: "var(--font-plex-mono)" }}
                  className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
                >
                  DOI
                </dt>
                <dd>
                  <a
                    href={doiUrl(pub.doi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-text break-all text-[0.9rem]"
                  >
                    {pub.doi}
                    <ExternalLink className="size-3.5 shrink-0" />
                  </a>
                </dd>
              </div>
            )}

            <div>
              <dt
                style={{ fontFamily: "var(--font-plex-mono)" }}
                className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-1"
              >
                Publication status
              </dt>
              <dd className="text-[0.9rem] text-foreground/80">
                {STATUS_NOTE[pub.status]}
              </dd>
            </div>
          </dl>

          {/* Quick links */}
          <div className="border border-border bg-surface-blue p-6 self-start">
            <p
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.62rem] uppercase tracking-[0.14em] text-muted mb-5"
            >
              Quick links
            </p>
            <ul className="space-y-3">
              {pub.doi && (
                <li>
                  <a
                    href={doiUrl(pub.doi)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cta-text text-[0.9rem]"
                  >
                    View on DOI.org
                    <ExternalLink className="size-3.5" />
                  </a>
                </li>
              )}
              <li>
                <Link href="/publications" className="cta-muted text-[0.9rem]">
                  Back to all publications
                  <ArrowRight className="size-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Related publications */}
        {related.length > 0 && (
          <section aria-labelledby="related-pubs" className="mt-16 border-t border-border pt-10">
            <h2
              id="related-pubs"
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.68rem] uppercase tracking-[0.18em] text-muted mb-8"
            >
              More {TYPE_LABEL[pub.type].toLowerCase()}s
            </h2>
            <ul>
              {related.map((p) => (
                <li key={p.id} className="border-t border-grid py-5">
                  <Link href={p.href} className="group block">
                    <span
                      style={{ fontFamily: "var(--font-plex-mono)" }}
                      className="text-[0.65rem] text-bronze opacity-80"
                    >
                      {p.year}
                    </span>
                    <p className="mt-1 text-[0.95rem] font-medium text-deep-navy group-hover:text-navy transition-colors leading-snug">
                      {p.title}
                    </p>
                    <p className="mt-1 text-[0.85rem] text-muted">{p.authors}</p>
                  </Link>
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
