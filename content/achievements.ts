export type Achievement = {
  id: string;
  title: string;
  description: string;
  date?: string;
  organization?: string;
  evidenceUrl?: string;
};

export const achievements: readonly Achievement[] = [];
