import type { Metadata } from "next";
import LearningJourney from "@/components/about/LearningJourney";
import Profile from "@/components/about/Profile";
import SkillCard from "@/components/about/SkillCard";
import { profile } from "@/content/profile";
import { technicalInterests } from "@/content/skills";

const title = "About | RootByYash";
const description =
  "Learn about Yash Pagar's background, cybersecurity interests and technical learning journey.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about/" },
  openGraph: { siteName: "RootByYash", title, description, type: "website" },
};

export default function AboutPage() {
  return (
    <div className="w-full space-y-10 py-4 sm:space-y-12 sm:py-8">
      <header>
        <p className="font-mono text-sm font-medium tracking-widest text-accent">
          02 / ABOUT ME
        </p>
        <h1 className="mt-4 text-4xl leading-tight font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
          Behind the terminal.
        </h1>
        <p className="mt-4 max-w-prose text-muted sm:text-lg">
          A curious mind exploring computers, networks and the world of cybersecurity.
        </p>
      </header>

      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-10">
        <Profile />
        <div className="min-w-0 space-y-6 lg:py-3">
          <section>
            <h2 className="text-2xl font-semibold tracking-tight">About Me</h2>
            <p className="mt-3 max-w-prose text-muted">{profile.biography}</p>
          </section>
          <section>
            <h2 className="text-xl font-semibold tracking-tight">My approach</h2>
            <p className="mt-3 max-w-prose text-muted">{profile.approach}</p>
          </section>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-semibold tracking-tight">Technical interests</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technicalInterests.map((interest) => (
            <SkillCard key={interest.title} {...interest} />
          ))}
        </ul>
      </section>

      <LearningJourney />
    </div>
  );
}
