import { profile } from "../content/profile";
import { technicalInterests } from "../content/skills";

export const terminalFiles = {
  "about.txt": [
    `${profile.name} · ${profile.role}`,
    profile.biography,
    profile.approach,
  ],
  "skills.txt": technicalInterests.map(({ title }) => title),
  "focus.txt": ["Cybersecurity", "Ethical Hacking", "Penetration Testing", "Linux & Networking"],
  "mission.txt": ["Learn. Explore. Secure."],
} as const;

export const terminalFilenames = Object.keys(terminalFiles);

export function readTerminalFile(filename: string): readonly string[] | undefined {
  return Object.hasOwn(terminalFiles, filename)
    ? terminalFiles[filename as keyof typeof terminalFiles]
    : undefined;
}
