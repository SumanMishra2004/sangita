"use client";

import { useMemo, useState } from "react";
import { publications, publicationYears } from "@/data/publications";
import { PublicationItem } from "./PublicationItem";
import type { PublicationType, PublicationStatus } from "@/types";

type SortKey = "newest" | "oldest";

interface FilterState {
  query: string;
  type: "" | PublicationType;
  year: "" | number;
  status: "" | PublicationStatus;
  sort: SortKey;
}

const initialFilters: FilterState = {
  query: "",
  type: "",
  year: "",
  status: "",
  sort: "newest",
};

const SECTIONS: { type: PublicationType; heading: string }[] = [
  { type: "journal",    heading: "Journal Articles" },
  { type: "conference", heading: "Conference Proceedings" },
  { type: "chapter",   heading: "Books & Chapters" },
];

const selectClass =
  "h-9 w-full border border-border bg-white pl-3 pr-8 text-[0.85rem] text-foreground appearance-none focus:outline-2 focus:outline-navy";

export function PublicationList() {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const patch = (p: Partial<FilterState>) =>
    setFilters((f) => ({ ...f, ...p }));

  const isFiltering =
    Boolean(filters.query) ||
    Boolean(filters.type) ||
    Boolean(filters.year) ||
    Boolean(filters.status);

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    let list = publications.filter((p) => {
      if (filters.type && p.type !== filters.type) return false;
      if (filters.year && p.year !== filters.year) return false;
      if (filters.status && p.status !== filters.status) return false;
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.authors.toLowerCase().includes(q) &&
        !p.venue.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
    list = [...list].sort((a, b) =>
      filters.sort === "newest" ? b.year - a.year : a.year - b.year,
    );
    return list;
  }, [filters]);

  return (
    <div>
      {/* ── Toolbar ── */}
      <div className="flex flex-col gap-4 border-b border-grid pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <input
            type="search"
            value={filters.query}
            onChange={(e) => patch({ query: e.target.value })}
            placeholder="Search by title, author or venue…"
            aria-label="Search publications"
            className="h-9 w-full border border-border bg-white pl-4 pr-4 text-[0.85rem] text-foreground placeholder:text-muted focus:outline-2 focus:outline-navy"
          />
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="relative min-w-[9.5rem]">
            <label htmlFor="filter-type" className="sr-only">Type</label>
            <select
              id="filter-type"
              value={filters.type}
              onChange={(e) => patch({ type: e.target.value as FilterState["type"] })}
              className={selectClass}
            >
              <option value="">All types</option>
              <option value="journal">Journal articles</option>
              <option value="conference">Conference papers</option>
              <option value="chapter">Books &amp; chapters</option>
            </select>
          </div>

          <div className="relative min-w-[7rem]">
            <label htmlFor="filter-year" className="sr-only">Year</label>
            <select
              id="filter-year"
              value={filters.year}
              onChange={(e) =>
                patch({ year: e.target.value ? Number(e.target.value) : "" })
              }
              className={selectClass}
            >
              <option value="">All years</option>
              {publicationYears.map((y) => (
                <option key={y} value={y}>{y}</option>
              ))}
            </select>
          </div>

          <div className="relative min-w-[12rem]">
            <label htmlFor="filter-status" className="sr-only">Status</label>
            <select
              id="filter-status"
              value={filters.status}
              onChange={(e) => patch({ status: e.target.value as FilterState["status"] })}
              className={selectClass}
            >
              <option value="">All statuses</option>
              <option value="published">Published</option>
              <option value="accepted">Accepted</option>
              <option value="conditionally-accepted">Conditionally accepted</option>
              <option value="revision-submitted">Revision submitted</option>
              <option value="communicated">Communicated</option>
            </select>
          </div>

          <div className="relative min-w-[9.5rem]">
            <label htmlFor="filter-sort" className="sr-only">Sort</label>
            <select
              id="filter-sort"
              value={filters.sort}
              onChange={(e) => patch({ sort: e.target.value as SortKey })}
              className={selectClass}
            >
              <option value="newest">Newest first</option>
              <option value="oldest">Oldest first</option>
            </select>
          </div>
        </div>
      </div>

      {/* ── Count + clear ── */}
      <div
        className="flex items-center justify-between py-3 text-[0.82rem] text-muted"
        role="status"
      >
        <p>
          {isFiltering ? (
            <>
              Showing <strong className="text-deep-navy">{filtered.length}</strong> of{" "}
              {publications.length} works
            </>
          ) : (
            <span>{publications.length} works across {SECTIONS.length} categories</span>
          )}
        </p>
        {isFiltering && (
          <button
            type="button"
            onClick={() => setFilters(initialFilters)}
            className="text-[0.82rem] font-medium text-navy hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* ── Content ── */}
      {isFiltering ? (
        /* Flat filtered list */
        filtered.length === 0 ? (
          <p className="border-t border-grid py-12 text-center text-[0.9rem] text-muted">
            No publications match the current search or filters.
          </p>
        ) : (
          <ol className="divide-y divide-grid border-t border-grid">
            {filtered.map((p, i) => (
              <li key={p.id}>
                <PublicationItem publication={p} number={i + 1} />
              </li>
            ))}
          </ol>
        )
      ) : (
        /* Grouped by type, CV-style */
        <div className="space-y-14 mt-4">
          {SECTIONS.map(({ type, heading }) => {
            const items = publications.filter((p) => p.type === type);
            if (items.length === 0) return null;
            return (
              <section key={type} aria-labelledby={`section-${type}`}>
                <h2
                  id={`section-${type}`}
                  className="mb-6 border-b border-grid pb-3 font-serif text-[1.35rem] font-bold text-deep-navy"
                >
                  {heading}
                  <span
                    style={{ fontFamily: "var(--font-plex-mono)" }}
                    className="ml-3 text-[0.7rem] font-normal uppercase tracking-[0.14em] text-bronze opacity-80 align-middle"
                  >
                    {items.length}
                  </span>
                </h2>
                <ol className="divide-y divide-grid border-t border-grid">
                  {items.map((p, i) => (
                    <li key={p.id}>
                      <PublicationItem publication={p} number={i + 1} />
                    </li>
                  ))}
                </ol>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
