"use client";

import { useState } from "react";
import { ExternalLink, ChevronDown } from "lucide-react";
import { doiUrl } from "@/data/publications";
import type { Publication, PublicationStatus } from "@/types";
import { cn } from "@/lib/utils";

const STATUS_LABEL: Record<PublicationStatus, string> = {
  published: "Published",
  accepted: "Accepted",
  "conditionally-accepted": "Conditionally Accepted",
  "revision-submitted": "Revision Submitted",
  communicated: "Communicated",
};

const TYPE_LABEL: Record<string, string> = {
  journal: "Journal Article",
  conference: "Conference Paper",
  chapter: "Book Chapter",
};

const AUTHOR_LIMIT = 4;

function HighlightedAuthors({ authors }: { authors: string }) {
  const parts = authors.split(/,\s*and\s*|,\s*(?=\S)/);
  return (
    <>
      {parts.map((part, i) => {
        const isSelf =
          /S\.?\s*Dutta|Dutta\s+S\b|D\.\s*Sangita(?!\s+Mondal)/i.test(part.trim());
        return (
          <span key={i}>
            {i > 0 && ", "}
            <span className={cn(isSelf && "font-semibold text-deep-navy")}>{part.trim()}</span>
          </span>
        );
      })}
    </>
  );
}

export function PublicationItem({
  publication,
  number,
}: {
  publication: Publication;
  number: number;
}) {
  const p = publication;
  const [expanded, setExpanded] = useState(false);
  const authorCount = p.authors.split(/,\s*and\s*|,\s*(?=\S)/).length;
  const longList = authorCount > AUTHOR_LIMIT;
  const truncatedAuthors = longList && !expanded
    ? p.authors.split(/,\s*(?=\S)/g).slice(0, AUTHOR_LIMIT).join(", ") + ", et al."
    : p.authors;

  return (
    <article className="grid grid-cols-1 gap-4 py-7 md:grid-cols-[5rem_1fr]">
      <div style={{ fontFamily: "var(--font-plex-mono)" }} className="md:pt-0.5">
        <span className="block text-[1.2rem] font-bold text-bronze opacity-70 leading-none">
          {String(number).padStart(2, "0")}
        </span>
        <span className="mt-1 block text-[0.6rem] uppercase tracking-[0.12em] text-muted">
          {TYPE_LABEL[p.type]}
        </span>
        <span className="block mt-0.5 text-[0.6rem] text-steel">{p.year}</span>
      </div>

      <div>
        <h3 className="font-sans text-[1.0rem] font-semibold leading-snug text-deep-navy">
          {p.title}
        </h3>

        <p className="mt-2 text-[0.88rem] text-muted">
          <HighlightedAuthors authors={truncatedAuthors} />
        </p>

        {longList && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="mt-1 flex items-center gap-1 text-[0.78rem] text-navy"
          >
            {expanded ? "Show fewer" : "Show all authors"}
            <ChevronDown
              className={cn("size-3.5 transition-transform", expanded && "rotate-180")}
            />
          </button>
        )}

        <p className="mt-2 text-[0.88rem] text-steel">
          <span className="italic">{p.venue}</span>
          {p.volume ? `, ${p.volume}` : ""}.
          {p.pages ? ` ${p.pages}.` : ""}
          {p.publisher ? ` ${p.publisher}.` : ""}
        </p>

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          <span
            style={{ fontFamily: "var(--font-plex-mono)" }}
            className={cn(
              "text-[0.65rem] uppercase tracking-[0.12em] font-medium",
              p.status === "published" ? "text-navy" : "text-bronze",
            )}
          >
            {STATUS_LABEL[p.status]}
          </span>

          {p.isbn && (
            <span
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] text-muted"
            >
              ISBN: {p.isbn}
            </span>
          )}
          {p.paperId && (
            <span
              style={{ fontFamily: "var(--font-plex-mono)" }}
              className="text-[0.65rem] text-muted"
            >
              Paper ID: {p.paperId}
            </span>
          )}

          {p.doi && (
            <a
              href={doiUrl(p.doi)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-text text-[0.82rem]"
            >
              DOI: {p.doi}
              <ExternalLink className="size-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
