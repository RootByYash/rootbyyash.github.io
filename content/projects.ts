export const projectCategories = ["Cybersecurity", "Networking", "Development", "Other"] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type ShowcaseImage<Directory extends "projects" | "certificates"> = {
  src: `/${Directory}/${string}`;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  technologies: readonly string[];
  image?: ShowcaseImage<"projects">;
  status?: string;
  repositoryUrl?: string;
  demoUrl?: string;
  outcomes?: readonly string[];
};

export const projects: readonly Project[] = [];
