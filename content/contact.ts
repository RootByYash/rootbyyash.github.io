import { profile } from "./profile";

type ContactInfo = {
  name: string;
  email: `${string}@${string}`;
  website: `https://${string}`;
  socials: readonly { label: "GitHub" | "LinkedIn"; href: `https://${string}` }[];
};

export const contact = {
  name: profile.name,
  email: "yashpagar.in@gmail.com",
  website: "https://rootbyyash.github.io/",
  socials: [
    { label: "GitHub", href: "https://github.com/RootByYash" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/yashpagar/" },
  ],
} as const satisfies ContactInfo;

export const contactEmailHref = `mailto:${contact.email}` as const;
