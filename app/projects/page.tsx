import type { Metadata } from "next";
import { AchievementCard, CertificationCard, ProjectCard } from "@/components/showcase/EntryCards";
import ProjectFilter from "@/components/showcase/ProjectFilter";
import { achievements } from "@/content/achievements";
import { certifications } from "@/content/certifications";
import { projects } from "@/content/projects";

const title = "Projects | RootByYash";
const description =
  "Explore Yash Pagar's cybersecurity projects, technical experiments, certifications and learning achievements.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects/" },
  openGraph: { siteName: "RootByYash", title, description, type: "website" },
};

export default function ProjectsPage() {
  return (
    <div className="w-full space-y-10 py-4 sm:space-y-12 sm:py-8">
      <header>
        <p className="font-mono text-sm font-medium tracking-widest text-accent">
          03 / PROJECTS
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Turning knowledge into practice.
        </h1>
        <p className="mt-4 max-w-prose text-muted sm:text-lg">
          Exploring technology through cybersecurity projects, practical experiments and hands-on learning.
        </p>
      </header>

      <section aria-labelledby="project-list">
        <h2 id="project-list" className="text-2xl font-semibold tracking-tight">Selected projects</h2>
        {projects.length ? (
          <ProjectFilter cards={projects.map((project) => ({
            id: project.id,
            category: project.category,
            card: <ProjectCard project={project} />,
          }))} />
        ) : (
          <p className="mt-5 rounded-panel border border-border bg-surface p-5 text-sm text-muted">
            Project documentation is being prepared. Check back as new work is added.
          </p>
        )}
      </section>

      <section aria-labelledby="certifications">
        <h2 id="certifications" className="text-2xl font-semibold tracking-tight">Learning milestones.</h2>
        {certifications.length ? (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {certifications.map((entry) => (
              <CertificationCard key={entry.id} certification={entry} />
            ))}
          </ul>
        ) : (
          <p className="mt-5 rounded-panel border border-border bg-surface p-5 text-sm text-muted">
            Verified certifications will be published here.
          </p>
        )}
      </section>

      <section aria-labelledby="achievements">
        <h2 id="achievements" className="text-2xl font-semibold tracking-tight">Beyond the classroom.</h2>
        {achievements.length ? (
          <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {achievements.map((entry) => (
              <AchievementCard key={entry.id} achievement={entry} />
            ))}
          </ul>
        ) : (
          <p className="mt-5 rounded-panel border border-border bg-surface p-5 text-sm text-muted">
            Learning milestones and achievements will be documented here.
          </p>
        )}
      </section>
    </div>
  );
}
