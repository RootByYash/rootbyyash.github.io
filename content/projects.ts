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

export const projects: readonly Project[] = [
  {
    id: "network-security-lab",
    title: "Network Security Lab",
    description: "A planned isolated network for studying normal DNS traffic and comparing captures against a documented baseline.",
    category: "Networking",
    status: "Concept",
    technologies: ["Linux", "Wireshark", "DNS"],
  },
  {
    id: "web-security-practice-lab",
    title: "Web Security Practice Lab",
    description: "A planned local web application for comparing browser behavior under different response-header policies.",
    category: "Cybersecurity",
    status: "Concept",
    technologies: ["HTTP", "Browser DevTools", "Content Security Policy"],
  },
  {
    id: "security-log-analyzer",
    title: "Security Log Analyzer",
    description: "A planned utility for normalizing timestamps and grouping activity in synthetic security logs.",
    category: "Development",
    status: "Concept",
    technologies: ["Python", "JSON", "Log analysis"],
  },
];
