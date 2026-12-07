import { profile } from "@/content/profile";

export default function Profile() {
  return (
    <section className="min-w-0 rounded-panel border border-border bg-surface p-5 sm:p-6">
      <h2 className="font-mono text-sm font-medium text-accent">Profile</h2>
      <p className="mt-4 text-2xl font-semibold">{profile.name}</p>
      <p className="mt-1 text-muted">{profile.role}</p>
      <dl className="mt-5 space-y-3 border-t border-border pt-4">
        <div>
          <dt className="text-sm text-muted">Education</dt>
          <dd>{profile.education}</dd>
        </div>
        <div>
          <dt className="text-sm text-muted">Current focus</dt>
          <dd>{profile.focus}</dd>
        </div>
      </dl>
    </section>
  );
}
