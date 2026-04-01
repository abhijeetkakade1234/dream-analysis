import Link from "next/link";

const FEATURES = [
  {
    title: "Archetypal Lens",
    body: "Extracts Jungian archetypes like Shadow, Anima/Animus, and Self from each dream narrative.",
  },
  {
    title: "Symbol Tracking",
    body: "Stores recurring symbols and motifs across sessions so patterns become visible over time.",
  },
  {
    title: "Session Memory",
    body: "Multi-turn context keeps each interpretation connected to your earlier dream entries.",
  },
  {
    title: "Private Archive",
    body: "Supabase-backed history lets you return to past analyses and continue the same thread.",
  },
];

export default function Home() {
  return (
    <div className="morpheus-space relative min-h-screen overflow-hidden px-5 py-8 md:px-8 md:py-10">
      <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8">
        <nav className="glass-panel fade-in-up flex items-center justify-between rounded-2xl px-5 py-4">
          <div>
            <p className="mono text-xs tracking-[0.22em] text-[var(--ink-dim)]">
              MORPHEUS
            </p>
            <p className="text-xl leading-none">Dream Analysis</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/history"
              className="mono rounded-lg border border-[var(--border)] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--ink-dim)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              History
            </Link>
            <Link
              href="/chat"
              className="mono rounded-lg border border-[var(--border-glow)] bg-[var(--accent-soft)] px-4 py-2 text-xs uppercase tracking-[0.12em] text-[var(--accent)] transition hover:brightness-125"
            >
              Start Session
            </Link>
          </div>
        </nav>

        <section className="glass-panel fade-in-up rounded-3xl p-7 md:p-11">
          <div className="mono inline-flex rounded-full border border-[var(--border)] bg-[var(--bg-input)] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[var(--gold)]">
            Depth Psychology Workspace
          </div>
          <h1 className="mt-5 max-w-4xl text-4xl leading-[1.04] md:text-7xl">
            A SaaS cockpit for dream intelligence, built on Jungian analysis.
          </h1>
          <p className="mt-5 max-w-3xl text-lg text-[var(--ink-dim)] md:text-2xl">
            Turn raw dream fragments into structured symbolic insight. Morpheus
            interprets meaning, tags archetypes, and saves a searchable history
            of your inner narrative.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/chat"
              className="mono rounded-xl border border-[var(--border-glow)] bg-[var(--accent-soft)] px-6 py-3 text-xs uppercase tracking-[0.12em] text-[var(--accent)] transition hover:brightness-125"
            >
              Analyze My Dream
            </Link>
            <Link
              href="/history"
              className="mono rounded-xl border border-[var(--border)] bg-[var(--bg-input)] px-6 py-3 text-xs uppercase tracking-[0.12em] text-[var(--ink-dim)] transition hover:border-[var(--gold)] hover:text-[var(--gold)]"
            >
              Explore Archive
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2">
          {FEATURES.map((feature) => (
            <article
              key={feature.title}
              className="glass-panel fade-in-up rounded-2xl p-6"
            >
              <p className="mono text-[11px] uppercase tracking-[0.14em] text-[var(--gold)]">
                Core Capability
              </p>
              <h2 className="mt-3 text-3xl">{feature.title}</h2>
              <p className="mt-3 text-[var(--ink-dim)]">{feature.body}</p>
            </article>
          ))}
        </section>

        <section className="glass-panel fade-in-up rounded-3xl p-7 md:p-10">
          <p className="mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-dim)]">
            Flow
          </p>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-input)] p-4">
              <h3 className="text-2xl">1. Capture</h3>
              <p className="mt-2 text-[var(--ink-dim)]">
                Paste the dream while details and emotional tone are fresh.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-input)] p-4">
              <h3 className="text-2xl">2. Interpret</h3>
              <p className="mt-2 text-[var(--ink-dim)]">
                Gemini returns prose plus structured archetypes, symbols, and
                individuation stage metadata.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-input)] p-4">
              <h3 className="text-2xl">3. Reflect</h3>
              <p className="mt-2 text-[var(--ink-dim)]">
                Revisit history to see repetition and personal myth unfolding.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
