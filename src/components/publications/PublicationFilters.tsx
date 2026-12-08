"use client";

import { Select } from "@/components/ui/select";
import { publicationYears } from "@/data/publications";
import type { PublicationStatus, PublicationType } from "@/types";

export interface FilterState {
  type: "" | PublicationType;
  year: "" | number;
  status: "" | PublicationStatus;
}

export function PublicationFilters({
  filters,
  onChange,
}: {
  filters: FilterState;
  onChange: (f: Partial<FilterState>) => void;
}) {
  return (
    <div className="flex flex-wrap gap-3">
      <div className="min-w-[9rem]">
        <label htmlFor="filter-type" className="sr-only">
          Filter by type
        </label>
        <Select
          id="filter-type"
          value={filters.type}
          onChange={(e) =>
            onChange({ type: e.target.value as FilterState["type"] })
          }
        >
          <option value="">All types</option>
          <option value="journal">Journal articles</option>
          <option value="conference">Conference papers</option>
          <option value="chapter">Books & chapters</option>
        </Select>
      </div>

      <div className="min-w-[7rem]">
        <label htmlFor="filter-year" className="sr-only">
          Filter by year
        </label>
        <Select
          id="filter-year"
          value={filters.year}
          onChange={(e) =>
            onChange({
              year: e.target.value ? Number(e.target.value) : "",
            })
          }
        >
          <option value="">All years</option>
          {publicationYears.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </Select>
      </div>

      <div className="min-w-[12rem]">
        <label htmlFor="filter-status" className="sr-only">
          Filter by status
        </label>
        <Select
          id="filter-status"
          value={filters.status}
          onChange={(e) =>
            onChange({ status: e.target.value as FilterState["status"] })
          }
        >
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="accepted">Accepted</option>
          <option value="conditionally-accepted">Conditionally accepted</option>
          <option value="revision-submitted">Revision submitted</option>
          <option value="communicated">Communicated</option>
        </Select>
      </div>
    </div>
  );
}
