import type { TechnicalInterest } from "@/content/skills";

export default function SkillCard({ title, description }: TechnicalInterest) {
  return (
    <li className="min-w-0 rounded-panel border border-border bg-surface p-5">
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
    </li>
  );
}
