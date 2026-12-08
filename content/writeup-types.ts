export type WriteupImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ArticleSection = "writeups" | "journal";

export type ArticleSummary = {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  tags: string[];
  readingMinutes: number;
  cover?: WriteupImage;
};

export type WriteupSummary = ArticleSummary & {
  platform: string;
  difficulty: "Easy" | "Medium" | "Hard" | "Insane";
};
