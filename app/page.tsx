import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return <Hero />;
}
