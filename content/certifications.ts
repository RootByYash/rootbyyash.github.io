import type { ShowcaseImage } from "./projects";

export type Certification = CertificateLayout | VerifiedCertification;

type CertificateLayout = {
  id: string;
  title: string;
  layout: string;
};

type VerifiedCertification = {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expirationDate?: string;
  verificationUrl?: string;
  image?: ShowcaseImage<"certificates">;
  publicCredentialId?: string;
};

export const certifications: readonly Certification[] = [
  {
    id: "network-concepts-layout",
    title: "Network Concepts Workshop",
    layout: "A certificate layout for a hands-on networking workshop, with space for the course scope and completion criteria.",
  },
  {
    id: "secure-design-layout",
    title: "Secure Design Foundations",
    layout: "A certificate layout for a foundational course, organized around learning objectives and assessment details.",
  },
];
