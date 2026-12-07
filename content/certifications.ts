import type { ShowcaseImage } from "./projects";

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  verificationUrl?: string;
  image?: ShowcaseImage<"certificates">;
  publicCredentialId?: string;
};

export const certifications: readonly Certification[] = [];
