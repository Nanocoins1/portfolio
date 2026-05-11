/**
 * Single-page portfolio for Raimondas — FinTech full-stack engineer.
 *
 * Pure static page, no client-side JS. Fast to load, indexable by
 * search engines, looks professional on mobile and desktop.
 *
 * Update the CASE_STUDIES array as new projects ship; everything
 * else auto-fills from the constants at the top.
 */

const PROFILE = {
  name: "Raimondas",
  tagline: "FinTech full-stack engineer. End-to-end. Production-grade. Solo.",
  location: "Vilnius, Lithuania · UTC+2",
  email: "raimis669@gmail.com",
  github: "https://github.com/Nanocoins1",
};

const ABOUT = `I build production-grade products solo — frontend, backend, mobile,
payments, AI integration, compliance. The last two I shipped: a premium
neobank with 23 AI-callable tools, multi-currency banking, and a crypto
wallet; and a production gambling platform with a server-authoritative
game engine and full KYC/AML pipeline. Available for remote contracts,
async-first, EU timezone.`;

const CASE_STUDIES = [
  {
    title: "Vela — premium neobank platform",
    blurb:
      "A solo-built consumer banking app: 14 IBAN jurisdictions, 6 currencies with real-time FX, an AI assistant with 23 callable tools (Anthropic Claude tool-use loop), a crypto wallet with live pricing, premium card management with biometric controls, savings vaults with auto-save rules, KYC flow, and a complete admin panel with audit logging. Ships as a web app + Android APK from a single codebase via Capacitor.",
    stack: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "Prisma 6 / PostgreSQL",
      "Tailwind + Framer Motion",
      "Capacitor (Android)",
      "Anthropic Claude (tool-use)",
      "Stripe + NOWPayments",
      "JWT + WebAuthn passkeys + TOTP 2FA",
      "5 locales (next-intl) + RTL",
    ],
    highlights: [
      "Server-authoritative transaction processing with full audit trail",
      "AI assistant orchestrates 23 tools (transfers, FX, insights, KYC)",
      "Single web codebase wraps into an Android APK via Capacitor",
      "Built solo end-to-end in ~3 months",
    ],
    link: "https://vela-production-5018.up.railway.app",
    linkLabel: "Live demo →",
  },
  {
    title: "Royal Casino — provably-fair gambling platform",
    blurb:
      "A solo-built online casino. 11 server-authoritative RNG games (Mines, Plinko, Dice, Limbo, Coinflip, Wheel, Hi-Lo, Crash, Dragon Crash, Dragon Tower, Blackjack with atomic double / split / insurance), AML pattern detection, KYC enforcement, 32-badge achievement system, rolling tournament templates, investor-safe role-based admin panel with audit log, and full pre-licensing compliance tooling. Real-money ready pending licensing.",
    stack: [
      "Express.js + Socket.io",
      "PostgreSQL",
      "Vanilla HTML/CSS + inline React",
      "Stripe (cards) + NOWPayments (crypto)",
      "Anthropic Claude + OpenAI (admin tools)",
      "AML scoring engine",
      "Pending-bet persistence layer",
    ],
    highlights: [
      "Every game outcome derived server-side — all client-side exploits closed",
      "Pending bets persisted to DB so unfinished rounds survive deploys",
      "Investor-safe admin model with capped roles + per-action audit log",
      "RTP calibrated through iteration (one slot: 429% → 96.66%)",
    ],
    link: null,
    linkLabel: "Demo available on request",
  },
];

const SKILLS = [
  {
    label: "Frontend",
    items: ["Next.js 14", "React 18 / 19", "TypeScript", "Tailwind", "Framer Motion"],
  },
  {
    label: "Backend",
    items: ["Node.js", "Express", "Prisma", "PostgreSQL", "Socket.io", "WebSockets"],
  },
  {
    label: "Mobile",
    items: ["Capacitor (Android)", "PWA", "Push notifications"],
  },
  {
    label: "Payments",
    items: ["Stripe (cards + webhooks)", "NOWPayments (crypto)", "SEPA"],
  },
  {
    label: "AI integration",
    items: [
      "Anthropic Claude (tool-use, streaming)",
      "OpenAI (DALL-E + GPT)",
      "Google Gemini",
    ],
  },
  {
    label: "Auth & security",
    items: ["JWT", "WebAuthn passkeys", "TOTP 2FA", "Biometric auth"],
  },
  {
    label: "Compliance",
    items: ["KYC flows", "AML detection", "Audit logging", "GDPR"],
  },
  {
    label: "Infrastructure",
    items: ["Railway", "Vercel", "GitHub Actions", "Capacitor APK builds"],
  },
];

const HOW_I_WORK = [
  "100% remote, async-first communication (Slack / Linear / GitHub / email)",
  "EU timezone (Vilnius, UTC+2) — overlaps with Berlin, Amsterdam, London, NYC mornings",
  "Typical contract: 4–8 weeks per build, full-time or part-time",
  "Best fit: full builds, MVP sprints, feature shipping, AI integration",
];

export default function Home() {
  return (
    <main className="max-w-3xl w-full mx-auto px-6 py-16 sm:py-24 flex-1">
      {/* Hero */}
      <header className="mb-20">
        <p className="text-xs uppercase tracking-[0.3em] text-amber-300/80 mb-3">
          {PROFILE.location}
        </p>
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
          {PROFILE.name}
        </h1>
        <p className="text-lg sm:text-xl text-slate-300 leading-relaxed mb-6">
          {PROFILE.tagline}
        </p>
        <div className="flex flex-wrap gap-3 text-sm">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center px-4 py-2 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-200 hover:bg-amber-500/20 transition"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-4 py-2 rounded-lg border border-slate-700 text-slate-300 hover:border-slate-500 transition"
          >
            GitHub →
          </a>
        </div>
      </header>

      {/* About */}
      <section className="mb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-4">
          About
        </h2>
        <p className="text-base text-slate-300 leading-relaxed whitespace-pre-line">
          {ABOUT}
        </p>
      </section>

      {/* Featured work */}
      <section className="mb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-6">
          Featured work
        </h2>
        <div className="space-y-12">
          {CASE_STUDIES.map((cs) => (
            <article key={cs.title} className="border-l-2 border-amber-500/40 pl-6">
              <h3 className="text-xl font-semibold text-white mb-2">
                {cs.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed mb-4">
                {cs.blurb}
              </p>

              <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Stack
              </p>
              <div className="flex flex-wrap gap-1.5 mb-4">
                {cs.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[11px] bg-slate-800/60 border border-slate-700 text-slate-300"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-2">
                Highlights
              </p>
              <ul className="space-y-1 mb-4">
                {cs.highlights.map((h) => (
                  <li
                    key={h}
                    className="text-sm text-slate-300 leading-relaxed flex gap-2"
                  >
                    <span className="text-amber-400 flex-shrink-0">→</span>
                    {h}
                  </li>
                ))}
              </ul>

              {cs.link ? (
                <a
                  href={cs.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-amber-300 hover:text-amber-200 transition"
                >
                  {cs.linkLabel}
                </a>
              ) : (
                <p className="text-sm text-slate-500 italic">{cs.linkLabel}</p>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-6">
          Tech stack
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {SKILLS.map((cat) => (
            <div key={cat.label}>
              <p className="text-xs font-semibold text-amber-300/80 mb-2">
                {cat.label}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {cat.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How I work */}
      <section className="mb-20">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-4">
          How I work
        </h2>
        <ul className="space-y-2">
          {HOW_I_WORK.map((line) => (
            <li
              key={line}
              className="text-sm text-slate-300 leading-relaxed flex gap-2"
            >
              <span className="text-amber-400 flex-shrink-0">→</span>
              {line}
            </li>
          ))}
        </ul>
      </section>

      {/* Contact */}
      <section className="border-t border-slate-800 pt-10">
        <h2 className="text-xs uppercase tracking-[0.3em] text-slate-500 mb-4">
          Get in touch
        </h2>
        <p className="text-base text-slate-300 leading-relaxed mb-4">
          The fastest way to reach me is email. I reply within 24 hours
          on weekdays. Send a paragraph about what you&apos;re building
          and the timeline — I&apos;ll tell you if it&apos;s a fit.
        </p>
        <a
          href={`mailto:${PROFILE.email}`}
          className="inline-flex items-center px-5 py-3 rounded-lg bg-gradient-to-r from-[#d9bb78] via-[#c9a961] to-[#a88b4c] text-[#0a0e1a] font-semibold hover:scale-[1.02] transition"
        >
          {PROFILE.email}
        </a>
      </section>

      <footer className="mt-16 pt-6 border-t border-slate-800 text-xs text-slate-500">
        © {new Date().getFullYear()} {PROFILE.name}.
      </footer>
    </main>
  );
}
