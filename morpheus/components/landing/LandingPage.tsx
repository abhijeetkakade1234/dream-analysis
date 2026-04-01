import Image from "next/image";
import Link from "next/link";

const FEATURES = [
  {
    title: "Archetypal Lens",
    body: "Detect the Presence of the Shadow, the Anima/Animus, and the Great Mother within your dream narratives.",
  },
  {
    title: "Symbol Tracking",
    body: "A digital lexicon that evolves with you. Track recurring motifs across months of journaling.",
  },
  {
    title: "Session Memory",
    body: "Context-aware interpretations based on your previous dreams and symbolic patterns.",
  },
  {
    title: "Private Archive",
    body: "Encrypted storage ensures your most intimate reflections remain private.",
  },
];

export function LandingPage() {
  return (
    <div className="morpheus-space min-h-screen text-[var(--ink)]">
      <header className="fixed top-0 z-50 w-full border-b border-[var(--border)] bg-[#131319]/80 backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4">
          <span className="text-xl italic tracking-tight">Morpheus</span>
          <nav className="mono hidden items-center gap-8 text-xs uppercase tracking-[0.16em] md:flex">
            <Link href="/history" className="text-[var(--accent)]">
              History
            </Link>
            <a className="text-[#cac4d4]" href="#pricing">
              Pricing
            </a>
            <a className="text-[#cac4d4]" href="#features">
              Archive
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <span className="text-lg text-[#cac4d4]">O</span>
            <Link
              href="/chat"
              className="mono rounded-lg bg-[var(--accent)] px-5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-[#3c1989]"
            >
              Start Session
            </Link>
          </div>
        </div>
      </header>

      <main className="px-6 pt-32">
        <section className="mx-auto mb-32 max-w-5xl text-center">
          <div className="mono inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[#574504] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#cdb36a]">
            AI-Powered Jungian Analysis
          </div>
          <h1 className="mt-8 text-5xl leading-[1.08] md:text-7xl">
            Your dreams speak
            <br />
            <span className="font-light italic text-[var(--accent)]">
              in a language older than words.
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-[#cac4d4] md:text-2xl">
            Unlock the wisdom of your subconscious. Morpheus blends modern AI
            with Jung&apos;s archetypal framework to decode the hidden narratives
            of your night.
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link
              href="/chat"
              className="mono rounded-md bg-gradient-to-r from-[var(--accent)] to-[#a78bfa] px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#381385]"
            >
              Begin Analysis
            </Link>
            <a
              href="#workflow"
              className="mono rounded-md border border-[var(--border)] px-10 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#dfc47a]"
            >
              See How It Works
            </a>
          </div>
        </section>

        <section className="mx-auto mb-32 max-w-7xl">
          <div className="glass-panel overflow-hidden rounded-2xl p-1">
            <div className="relative h-[420px] overflow-hidden rounded-xl md:h-[600px]">
              <Image
                className="object-cover opacity-60 mix-blend-lighten"
                alt="Dreamy night sky above a still lake"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBkjVWBt6rwq6z5B3HybTDepbJQFEAPWBDCpSESLC03r-9ggMvEP8xJoqFr5C-PwvCd_cbHbhjP3PaXRiofOMr-SHxMfpBHraoAKzfy_Nt3RsNOMPWNePCeKJbUVrYx2lArcaOS45ey6-Bfd-2K0HZKmqMSfvQSdkSPsHVzOa-s07aYHUG5iKfxiwSWvloFP44l5xlrEofNOGdM7jsGqahw4l0qyyT7R1huuvY9WgjyU-xSY8S4V49HVBXvWaAmA7iIhgqwrtHZrPH"
                fill
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] to-transparent" />
              <div className="absolute bottom-10 left-8 max-w-md md:bottom-12 md:left-12">
                <p className="text-2xl italic md:text-3xl">
                  &quot;The dream is the small hidden door in the deepest and most
                  intimate sanctum of the soul.&quot;
                </p>
                <p className="mono mt-4 text-xs uppercase tracking-[0.14em] text-[#dfc47a]">
                  Carl Jung
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="mx-auto mb-32 max-w-7xl">
          <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h2 className="text-4xl md:text-5xl">
              The Depth Beneath
              <br />
              <span className="italic text-[var(--accent)]">the Dream</span>
            </h2>
            <p className="max-w-sm text-lg text-[#cac4d4]">
              Move beyond literal interpretation and explore recurring myths
              that shape your waking life.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="glass-panel rounded-2xl p-10">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[radial-gradient(circle,var(--accent)_0%,transparent_70%)]">
                  <span className="text-xl text-[var(--accent)]">O</span>
                </div>
                <h3 className="text-2xl">{feature.title}</h3>
                <p className="mt-3 leading-relaxed text-[#cac4d4]">{feature.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="workflow" className="mx-auto mb-32 max-w-7xl py-12 text-center">
          <div className="grid gap-10 md:grid-cols-3">
            {[
              ["01", "Capture", "Write your dream as soon as you wake."],
              ["02", "Interpret", "Morpheus analyzes symbol, tone, and archetype."],
              ["03", "Reflect", "Integrate the message into your waking life."],
            ].map(([num, title, body]) => (
              <div key={num} className="flex flex-col items-center">
                <div className="mono mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-panel)] text-sm font-bold text-[var(--accent)]">
                  {num}
                </div>
                <h4 className="text-2xl">{title}</h4>
                <p className="mt-2 max-w-[220px] text-[#cac4d4]">{body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="pricing" className="mx-auto mb-32 max-w-3xl text-center">
          <div className="glass-panel relative overflow-hidden rounded-3xl p-12 md:p-16">
            <h2 className="text-4xl">Early Access</h2>
            <p className="mono mt-3 text-sm uppercase tracking-[0.14em] text-[#dfc47a]">
              Free During Beta
            </p>
            <ul className="mx-auto mt-10 max-w-md space-y-4 text-left text-[#cac4d4]">
              <li>* Unlimited Dream Logs</li>
              <li>* Deep Archetypal Analysis</li>
              <li>* Cross-Dream Theme Detection</li>
              <li>* Journal Export</li>
            </ul>
            <Link
              href="/chat"
              className="mono mt-10 inline-block w-full rounded-md bg-[var(--accent)] px-6 py-4 text-sm font-bold uppercase tracking-[0.12em] text-[#381385]"
            >
              Claim Your Access
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
