import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import TerminalIntro from "@/components/terminal/TerminalIntro";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <Hero>
      <TerminalIntro />
    </Hero>
  );
}
