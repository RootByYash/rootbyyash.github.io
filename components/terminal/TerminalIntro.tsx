import { profile } from "@/content/profile";

const transcript = [
  { command: "whoami", output: [profile.terminalUsername] },
  {
    command: "cat focus.txt",
    output: [
      "Cybersecurity",
      "Ethical Hacking",
      "Penetration Testing",
      "Linux & Networking",
    ],
  },
  { command: "cat mission.txt", output: ["Learn. Explore. Secure."] },
];

export default function TerminalIntro() {
  return (
    <section className="min-w-0 rounded-panel border border-border bg-surface font-mono">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-border px-4 py-3 sm:px-6">
        <span aria-hidden="true" className="flex shrink-0 gap-1.5">
          <span className="size-2 rounded-full bg-error" />
          <span className="size-2 rounded-full bg-warning" />
          <span className="size-2 rounded-full bg-success" />
        </span>
        <p className="min-w-0 text-xs font-medium wrap-anywhere text-muted sm:text-sm">
          yash@rootbyyash:~
        </p>
      </header>
      <div className="space-y-4 px-4 py-5 text-sm/6 wrap-anywhere sm:px-6">
        <h2 className="text-xs font-medium text-muted">Simulated terminal</h2>
        {transcript.map(({ command, output }) => (
          <div key={command}>
            <p className="font-semibold text-accent">
              <span aria-hidden="true">$ </span>
              <code>{command}</code>
            </p>
            {output.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        ))}
        <p aria-hidden="true" className="text-accent">
          $ <span className="text-success">_</span>
        </p>
      </div>
    </section>
  );
}
