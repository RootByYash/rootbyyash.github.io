"use client";

import { Fragment, useState, type ReactNode } from "react";
import type { WriteupSummary } from "@/content/writeup-types";

type Entry = Pick<WriteupSummary, "slug" | "title" | "description" | "tags" | "platform" | "difficulty" | "category"> & {
  card: ReactNode;
};

const fields = ["platform", "difficulty", "category"] as const;
const labels = { platform: "Platform", difficulty: "Difficulty", category: "Category" };
const initial = { search: "", platform: "", difficulty: "", category: "" };
const fieldClass = "min-h-11 w-full min-w-0 rounded-md border border-muted bg-surface px-3 text-foreground";

export default function WriteupFilter({ entries }: { entries: Entry[] }) {
  const [filters, setFilters] = useState(initial);
  const query = filters.search.trim().toLowerCase();
  const results = entries.filter((entry) =>
    (!query || [entry.title, entry.description, ...entry.tags].some((text) => text.toLowerCase().includes(query))) &&
    fields.every((field) => !filters[field] || filters[field] === entry[field]),
  );

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid min-w-0 gap-2 text-sm font-medium">
          Search write-ups
          <input type="search" value={filters.search} onChange={(event) => setFilters({ ...filters, search: event.target.value })} className={fieldClass} />
        </label>
        {fields.map((field) => (
          <label key={field} className="grid min-w-0 gap-2 text-sm font-medium">
            {labels[field]}
            <select value={filters[field]} onChange={(event) => setFilters({ ...filters, [field]: event.target.value })} className={fieldClass}>
              <option value="">All</option>
              {[...new Set(entries.map((entry) => entry[field]))].sort().map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        ))}
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p role="status" className="text-sm text-muted">
          {results.length === 0 ? "No write-ups match these filters." : `${results.length} ${results.length === 1 ? "write-up" : "write-ups"} shown.`}
        </p>
        <button type="button" onClick={() => setFilters(initial)} className="min-h-11 rounded-md px-2 text-sm text-accent underline underline-offset-4">
          Reset filters
        </button>
      </div>
      {results.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {results.map(({ slug, card }) => <Fragment key={slug}>{card}</Fragment>)}
        </ul>
      )}
    </div>
  );
}
