"use client";

import { Fragment, useState, type ReactNode } from "react";
import { projectCategories, type ProjectCategory } from "@/content/projects";

type ProjectCard = {
  id: string;
  category: ProjectCategory;
  card: ReactNode;
};

export default function ProjectFilter({ cards }: { cards: readonly ProjectCard[] }) {
  const [category, setCategory] = useState("");
  const availableCategories = projectCategories.filter((option) =>
    cards.some((card) => card.category === option),
  );
  const filtered = cards.filter((item) => !category || item.category === category);
  const status = filtered.length
    ? `${filtered.length} ${filtered.length === 1 ? "project" : "projects"} shown.`
    : "No published projects match this category.";

  return (
    <div className="mt-5 space-y-4">
      <label className="flex w-fit max-w-full flex-col gap-2 text-sm font-medium">
        Filter by category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          className="min-h-11 max-w-full rounded-md border border-muted bg-surface px-3 text-foreground"
        >
          <option value="">All</option>
          {availableCategories.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </label>
      <p
        role="status"
        className={filtered.length ? "text-sm text-muted" : "rounded-panel border border-border bg-surface p-5 text-sm text-muted"}
      >
        {status}
      </p>
      {filtered.length > 0 && (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(({ id, card }) => <Fragment key={id}>{card}</Fragment>)}
        </ul>
      )}
    </div>
  );
}
