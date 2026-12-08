export type WriteupImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type WriteupSummary = {
  slug: string;
  title: string;
  description: string;
  platform: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
  category: string;
  date: string;
  tags: string[];
  readingMinutes: number;
  cover?: WriteupImage;
};
