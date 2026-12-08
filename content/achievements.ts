export type Achievement = {
  id: string;
  title: string;
  description: string;
  date?: string;
  organization?: string;
  evidenceUrl?: string;
};

export const achievements: readonly Achievement[] = [
  {
    id: "practice-notebook-goal",
    title: "Build a repeatable lab notebook",
    description: "Learning goal: record the scope, inputs, observations and remaining questions for each practice exercise.",
  },
  {
    id: "protocol-diagram-goal",
    title: "Document a DNS lookup",
    description: "Learning goal: diagram a lookup from the client through the resolver and explain how caching changes the result.",
  },
];
