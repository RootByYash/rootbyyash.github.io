import { learningJourney } from "@/content/profile";

export default function LearningJourney() {
  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">Learning journey</h2>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {learningJourney.map(({ title, description }) => (
          <li key={title} className="min-w-0 border-l border-border pl-4">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
