import type { Achievement } from "@/content/achievements";
import type { Certification } from "@/content/certifications";
import type { Project } from "@/content/projects";
import ShowcaseCard from "./ShowcaseCard";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <ShowcaseCard
      title={project.title}
      image={project.image}
      detail={project.status ? `${project.category} · ${project.status}` : project.category}
      actions={[
        { label: "View repository", url: project.repositoryUrl },
        { label: "View demo", url: project.demoUrl },
      ]}
    >
      <p>{project.description}</p>
      {project.technologies.length > 0 && (
        <ul aria-label="Technologies" className="flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <li key={technology} className="max-w-full rounded-md border border-border px-2 py-1 font-mono text-xs">
              {technology}
            </li>
          ))}
        </ul>
      )}
      {project.outcomes && project.outcomes.length > 0 && (
        <div>
          <p className="font-medium text-foreground">Outcomes</p>
          <ul className="mt-1 list-disc space-y-1 pl-5">
            {project.outcomes.map((outcome) => <li key={outcome}>{outcome}</li>)}
          </ul>
        </div>
      )}
    </ShowcaseCard>
  );
}

export function CertificationCard({ certification }: { certification: Certification }) {
  if ("layout" in certification && typeof certification.layout === "string") {
    return (
      <ShowcaseCard title={certification.title} detail="Sample certificate layout">
        <p>{certification.layout}</p>
      </ShowcaseCard>
    );
  }

  if (!("issuer" in certification)) return null;
  return (
    <ShowcaseCard
      title={certification.title}
      image={certification.image}
      detail={certification.issuer}
      actions={[{ label: "Verify credential", url: certification.verificationUrl }]}
    >
      <p>Issued <time dateTime={certification.issueDate}>{certification.issueDate}</time></p>
      {certification.expirationDate && (
        <p>Expires <time dateTime={certification.expirationDate}>{certification.expirationDate}</time></p>
      )}
      {certification.publicCredentialId && <p>Credential ID {certification.publicCredentialId}</p>}
    </ShowcaseCard>
  );
}

export function AchievementCard({ achievement }: { achievement: Achievement }) {
  return (
    <ShowcaseCard
      title={achievement.title}
      detail={achievement.organization}
      actions={[{ label: "View evidence", url: achievement.evidenceUrl }]}
    >
      <p>{achievement.description}</p>
      {achievement.date && <time dateTime={achievement.date}>{achievement.date}</time>}
    </ShowcaseCard>
  );
}
