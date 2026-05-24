import Image from "next/image";
import { AnimateIn } from "./components/animate-in";

const integrations = [
  "Fidelity",
  "E*TRADE",
  "Discover",
  "Chase",
  "Amex",
  "Vanguard",
  "Schwab",
  "Coinbase",
];

const features = [
  {
    title: "Connect everything",
    description:
      "Link checking, savings, investments, credit cards, and loans through secure Plaid-powered connections.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
        />
      </svg>
    ),
  },
  {
    title: "Assets minus debt",
    description:
      "Net worth calculated automatically — investments, cash, property, minus mortgages, loans, and credit balances.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"
        />
      </svg>
    ),
  },
  {
    title: "Always up to date",
    description:
      "Balances sync in the background so you always know where you stand — no manual spreadsheets required.",
    icon: (
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182"
        />
      </svg>
    ),
  },
];

const steps = [
  {
    step: "01",
    title: "Link your accounts",
    description: "Securely connect banks, brokerages, and credit cards in minutes.",
  },
  {
    step: "02",
    title: "We organize the math",
    description: "Assets and liabilities are categorized and totaled automatically.",
  },
  {
    step: "03",
    title: "Watch your net worth grow",
    description: "Track trends over time and see the full picture in one dashboard.",
  },
];

const accounts = [
  { name: "Fidelity 401(k)", value: "$312,400", positive: true, initial: "F", color: "bg-green-600" },
  { name: "Chase Checking", value: "$18,240", positive: true, initial: "C", color: "bg-blue-600" },
  { name: "Discover Card", value: "$4,820", positive: false, initial: "D", color: "bg-orange-500" },
];

function MiniChart() {
  return (
    <svg viewBox="0 0 280 48" className="mt-4 h-12 w-full" fill="none">
      <path
        d="M0 38 Q40 36, 60 28 T120 22 T180 14 T240 8 T280 4"
        stroke="url(#chartGradient)"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="animate-draw-line"
      />
      <defs>
        <linearGradient id="chartGradient" x1="0" y1="0" x2="280" y2="0">
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function DashboardPreview() {
  return (
    <div className="relative">
      <Image
        src="/hero-graphic.svg"
        alt=""
        width={320}
        height={256}
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-12 w-48 opacity-60 md:w-56 dark:opacity-30"
      />
      <div className="animate-float hover-lift relative w-full max-w-md rounded-2xl border border-border bg-white p-6 shadow-2xl shadow-emerald-500/10 dark:bg-slate-900 dark:shadow-emerald-500/5">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Net worth
          </span>
          <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
            +12.4% this year
          </span>
        </div>
        <p className="font-mono text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
          $847,230
        </p>
        <MiniChart />
        <div className="mt-4 grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-950/40">
            <p className="text-xs font-medium uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              Assets
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">
              $920,000
            </p>
          </div>
          <div className="rounded-xl bg-red-50 p-4 dark:bg-red-950/30">
            <p className="text-xs font-medium uppercase tracking-wider text-red-600 dark:text-red-400">
              Debt
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">
              $72,770
            </p>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          {accounts.map((account, i) => (
            <div
              key={account.name}
              className={`animate-fade-in-up flex items-center justify-between rounded-lg border border-border px-3 py-2.5 stagger-${i + 3}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold text-white ${account.color}`}
                >
                  {account.initial}
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {account.name}
                </span>
              </div>
              <span
                className={`font-mono text-sm font-medium ${account.positive ? "text-slate-900 dark:text-white" : "text-red-600 dark:text-red-400"}`}
              >
                {account.positive ? account.value : `−${account.value}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const allIntegrations = [...integrations, ...integrations];

  return (
    <div className="flex flex-col">
      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#" className="flex items-center gap-2 transition-transform hover:scale-[1.02]">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-sm font-bold text-white">
              N
            </div>
            <span className="text-lg font-semibold tracking-tight">Networth</span>
          </a>
          <div className="hidden flex-1 items-center justify-center gap-8 text-sm font-medium text-slate-600 dark:text-slate-400 md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">
              Features
            </a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <a href="#integrations" className="transition-colors hover:text-foreground">
              Integrations
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#waitlist"
              className="rounded-full bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition-all hover:scale-105 hover:bg-emerald-700 active:scale-95"
            >
              Login
            </a>
            <button
              type="button"
              className="rounded-full border border-emerald-600 bg-white px-4 py-2 text-sm font-medium text-emerald-600 transition-all hover:scale-105 hover:bg-emerald-50 active:scale-95"
            >
              Sign up
            </button>
          </div>
        </nav>
      </header>

      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl animate-blob dark:bg-emerald-900/20" />
        <div className="pointer-events-none absolute -right-16 bottom-10 h-56 w-56 rounded-full bg-teal-200/30 blur-3xl animate-blob-delayed dark:bg-teal-900/15" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100/80 via-background to-background dark:from-emerald-950/40" />

        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:py-28">
          <div>
            <p className="animate-fade-in-up mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-400">
              <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Now connecting via Plaid
            </p>
            <h1 className="animate-fade-in-up stagger-1 text-4xl font-semibold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl sm:leading-tight">
              Your complete net worth,{" "}
              <span className="text-emerald-600 dark:text-emerald-400">
                in one place
              </span>
            </h1>
            <p className="animate-fade-in-up stagger-2 mt-6 max-w-lg text-lg leading-relaxed text-slate-600 dark:text-slate-400">
              Connect Fidelity, E*TRADE, Discover, and thousands of other
              institutions. See assets, debt, and your true net worth — updated
              automatically.
            </p>
            <form
              id="waitlist"
              className="animate-fade-in-up stagger-3 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <input
                type="email"
                placeholder="you@email.com"
                className="h-12 flex-1 rounded-full border border-border bg-white px-5 text-sm outline-none transition-shadow placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500/30 dark:bg-slate-900"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="h-12 shrink-0 rounded-full bg-emerald-600 px-6 text-sm font-medium text-white transition-all hover:scale-105 hover:bg-emerald-700 active:scale-95"
              >
                Join waitlist
              </button>
            </form>
            <p className="animate-fade-in-up stagger-4 mt-3 text-xs text-slate-500">
              Free during beta. No credit card required.
            </p>
          </div>
          <div className="animate-fade-in-up stagger-2 flex justify-center md:justify-end">
            <DashboardPreview />
          </div>
        </div>
      </section>

      <section id="integrations" className="overflow-hidden border-y border-border bg-muted py-12">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Works with your favorite institutions
        </p>
        <div className="relative">
          <div className="animate-marquee flex w-max gap-3 px-6">
            {allIntegrations.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="shrink-0 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium text-slate-700 transition-transform hover:scale-105 dark:text-slate-300"
              >
                {name}
              </span>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            + 12,000 more via Plaid
          </p>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <AnimateIn>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
              Everything you need to know your number
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
              Stop juggling logins and spreadsheets. Networth pulls it all together.
            </p>
          </div>
        </AnimateIn>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {features.map((feature, i) => (
            <AnimateIn key={feature.title} delay={i * 120}>
              <div className="hover-lift h-full rounded-2xl border border-border bg-background p-8 hover:shadow-lg hover:shadow-emerald-500/5">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 transition-transform group-hover:scale-110 dark:bg-emerald-950 dark:text-emerald-400">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>
            </AnimateIn>
          ))}
        </div>
      </section>

      <section
        id="how-it-works"
        className="border-t border-border bg-muted py-20 md:py-28"
      >
        <div className="mx-auto max-w-6xl px-6">
          <AnimateIn>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
                Up and running in minutes
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
                Three steps to a clear picture of your finances.
              </p>
            </div>
          </AnimateIn>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((item, i) => (
              <AnimateIn key={item.step} delay={i * 150}>
                <div className="relative">
                  <span className="font-mono text-5xl font-bold text-emerald-100 transition-colors dark:text-emerald-950">
                    {item.step}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <AnimateIn>
          <div className="relative overflow-hidden rounded-3xl bg-emerald-600 px-8 py-16 text-center md:px-16">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,255,255,0.15),_transparent_60%)]" />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to see your real net worth?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-emerald-100">
                Join the waitlist and be first to connect your accounts when we
                launch.
              </p>
              <a
                href="#waitlist"
                className="mt-8 inline-flex h-12 items-center rounded-full bg-white px-8 text-sm font-medium text-emerald-700 transition-all hover:scale-105 hover:bg-emerald-50 active:scale-95"
              >
                Get early access
              </a>
            </div>
          </div>
        </AnimateIn>
      </section>

      <footer className="mt-auto border-t border-border py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-xs font-bold text-white">
              N
            </div>
            <span className="font-medium text-slate-700 dark:text-slate-300">
              Networth
            </span>
          </div>
          <p>© {new Date().getFullYear()} Networth. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
