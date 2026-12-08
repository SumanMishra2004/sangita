"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function PublicationSearch({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative w-full md:max-w-md">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
      />
      <Input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by title or author…"
        aria-label="Search publications by title or author"
        className="pl-9"
      />
    </div>
  );
}
