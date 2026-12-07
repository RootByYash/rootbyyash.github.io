import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold tracking-tight text-accent sm:text-5xl">
        RootByYash
      </h1>

      <p className="mt-4 text-lg text-muted">
        Cybersecurity Portfolio
      </p>

      <p className="mt-8 font-mono text-sm text-success">
        System initialized successfully_
      </p>
    </div>
  );
}
