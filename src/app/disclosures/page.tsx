import type { Metadata } from "next";
import Link from "next/link";
import AnimatedLogo from "@/components/AnimatedLogo";
import CloudChip from "@/components/CloudChip";
import MenoidWordmark from "@/components/MenoidWordmark";
import { DOCS_URL, HOME_URL } from "@/lib/links";

/* ────────────────────────────────────────────────────────────
   DISCLOSURES — with Privacy and Terms, the three footer links.
   One short page in the homepage's lilac sky, so the footer's
   Privacy / Terms land on #privacy / #terms here.

   Every line is checked against the code; change them together:
   - fees: the pool charges none; the relayer's fee is gas plus a
     margin (backend/v1mainnet/fees.js), shown in the app first
   - custody: NoidPool is UUPS-upgradeable by its owner key
   - privacy: no cookies or analytics; localStorage holds only
     the last wallet, chosen chain and custom tokens (useMenoid.ts)
   ──────────────────────────────────────────────────────────── */

const UPDATED = "14 December 2026";

const title = "Disclosures — Menoid";
const description =
  "Menoid is an experimental, open-source research project. It is not a commercial product: the protocol charges no fees and never takes custody of user funds.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { type: "website", siteName: "Menoid", title, description },
  twitter: { card: "summary_large_image", title, description },
};

type Item = { title: string; body: React.ReactNode };

const DISCLOSURES: Item[] = [
  {
    title: "Fees",
    body: (
      <>
        The pool contract charges no fees. Private sends, swaps and unmasks are submitted by a relayer, which pays their gas and is paid back with a network fee: that gas plus
        a small margin, shown in the app before you confirm. Masking is an ordinary transaction from your own wallet, so you pay its gas directly.
      </>
    ),
  },
  {
    title: "Custody",
    body: (
      <>
        Masked funds sit in the Menoid pool contract on each chain, and only the keys made in your browser can spend them. Menoid never holds your keys or your funds.
      </>
    ),
  },
  {
    title: "Risk",
    body: (
      <>
        The contracts are experimental, have not been independently audited, and can still be upgraded by the project&apos;s admin key. Use only small amounts you can afford to
        lose.
      </>
    ),
  },
  {
    title: "Viewing keys",
    body: (
      <>
        Private from the public, auditable when required. Every account has a viewing key; shared with an auditor, an exchange or an authority, it shows the account&apos;s
        private activity. It is read-only and can never spend.
      </>
    ),
  },
  {
    title: "Acceptable use",
    body: (
      <>
        Menoid must not be used for illegal activity, including money laundering, sanctions evasion and fraud. You are responsible for following the laws that apply to you.
      </>
    ),
  },
  {
    title: "Testnets",
    body: <>V0.5, the browser extension and the Android app, runs only on testnets, with test tokens that have no value.</>,
  },
  {
    title: "Not advice",
    body: <>Nothing on this site is financial, investment, legal or tax advice.</>,
  },
];

const PRIVACY: Item[] = [
  {
    title: "No cookies, no analytics",
    body: <>The site and the app set no cookies and run no analytics or trackers. There are no accounts to create.</>,
  },
  {
    title: "Your keys stay in your browser",
    body: (
      <>
        The app makes your private keys from one wallet signature, inside your browser, and never sends them to Menoid&apos;s servers. Your browser&apos;s local storage keeps
        only small preferences: the last wallet you used, your chosen chain and any tokens you added.
      </>
    ),
  },
  {
    title: "What the server sees",
    body: (
      <>
        Menoid&apos;s backend serves public chain data (pool events, prices, quotes and fees) and relays finished, proven transactions, which are public on-chain anyway. Like any
        web server, it sees your IP address and the requests your browser makes, such as the public address whose registration it checks. It records relayed transactions
        (chain, type, transaction hash, gas and fee) and no names, emails or other personal data.
      </>
    ),
  },
  {
    title: "What the chain shows",
    body: (
      <>
        Masking and unmasking are public transactions from and to public addresses. Private sends and swaps hide the sender, the receiver, the amount and the token from
        everyone except whoever you give your viewing key.
      </>
    ),
  },
];

const TERMS: Item[] = [
  {
    title: "Provided as is",
    body: (
      <>
        Menoid is experimental research software, provided &ldquo;as is&rdquo;, without warranty of any kind. You use the site, the app and the contracts at your own risk.
      </>
    ),
  },
  {
    title: "Your responsibility",
    body: (
      <>
        You are responsible for your wallet, your keys and your transactions, and for following the laws that apply to you. Blockchain transactions cannot be reversed.
      </>
    ),
  },
  {
    title: "No liability",
    body: <>To the fullest extent the law allows, the authors are not liable for any loss that comes from using Menoid.</>,
  },
  {
    title: "Changes",
    body: <>These terms and the software may change as the research goes on; the date at the top shows the latest update.</>,
  },
];

function Section({ id, heading, items }: { id: string; heading: string; items: Item[] }) {
  return (
    <section id={id} className="scroll-mt-8 border-t pt-10" style={{ borderColor: "rgba(141,109,204,0.2)" }}>
      <h2 className="font-round font-semibold tracking-[-0.02em] text-[var(--violet-deep)]" style={{ fontSize: "clamp(24px, 3vw, 30px)" }}>
        {heading}
      </h2>
      <dl className="mt-6 flex flex-col gap-5">
        {items.map((it) => (
          <div key={it.title} className="grid gap-1.5 sm:grid-cols-[168px_1fr] sm:gap-6">
            <dt className="font-mono text-[11px] font-semibold uppercase leading-[1.9] tracking-[0.2em] text-[var(--violet)]">{it.title}</dt>
            <dd className="text-[15px] leading-relaxed text-[var(--violet-deep)]/80">{it.body}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

const chipLink = "rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[var(--violet-deep)] transition-colors hover:bg-white";

export default function DisclosuresPage() {
  return (
    <main
      className="relative isolate min-h-dvh overflow-hidden"
      style={{ background: "linear-gradient(180deg, #EDE4FC 0%, #F3ECFE 40%, #E9DFFB 100%)" }}
    >
      <div className="menoid-grid pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <header className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 pt-7 sm:px-6">
        <Link href={HOME_URL} aria-label="Menoid home" className="shrink-0">
          <CloudChip className="gap-2 px-3.5 py-1.5 transition-transform duration-300 hover:-translate-y-0.5">
            <AnimatedLogo className="h-10 w-10" style={{ filter: "drop-shadow(0 2px 4px rgba(64,36,122,0.28))" }} />
            <MenoidWordmark tone="violet" className="h-[15px] w-auto sm:h-[17px]" />
          </CloudChip>
        </Link>
        <Link href={HOME_URL}>
          <CloudChip className="px-4 py-1.5 transition-transform duration-300 hover:-translate-y-0.5">
            <span className="font-round text-[13px] font-semibold text-[var(--violet-deep)]">← Home</span>
          </CloudChip>
        </Link>
      </header>

      <article className="mx-auto max-w-3xl px-4 pb-20 pt-12 sm:px-6 sm:pt-16">
        <div
          className="rounded-[28px] border px-6 py-10 sm:px-10 sm:py-12"
          style={{ borderColor: "rgba(141,109,204,0.22)", background: "rgba(255,255,255,0.72)", boxShadow: "0 30px 70px rgba(78,47,142,0.12)" }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.34em] text-[var(--violet)]">✦ Last updated {UPDATED} ✦</p>
          <h1 className="font-round mt-3 font-semibold tracking-[-0.02em] text-[var(--violet-deep)]" style={{ fontSize: "clamp(36px, 5vw, 52px)", lineHeight: 1.05 }}>
            Disclosures
          </h1>

          {/* the one paragraph that matters most */}
          <p
            className="mt-7 rounded-2xl border px-5 py-4 text-[16.5px] leading-relaxed text-[var(--violet-deep)] sm:text-[18px]"
            style={{ borderColor: "rgba(141,109,204,0.3)", background: "rgba(237,228,252,0.7)" }}
          >
            Menoid is an experimental, open-source research project. It is not a commercial product: the protocol charges no fees and never takes custody of user funds. It
            must not be used for illegal activity.
          </p>

          <nav className="mt-7 flex flex-wrap gap-2" aria-label="On this page">
            <a href="#disclosures" className={chipLink} style={{ borderColor: "rgba(141,109,204,0.3)" }}>
              Disclosures
            </a>
            <a href="#privacy" className={chipLink} style={{ borderColor: "rgba(141,109,204,0.3)" }}>
              Privacy
            </a>
            <a href="#terms" className={chipLink} style={{ borderColor: "rgba(141,109,204,0.3)" }}>
              Terms
            </a>
          </nav>

          <div className="mt-10 flex flex-col gap-12">
            <Section id="disclosures" heading="Disclosures" items={DISCLOSURES} />
            <Section id="privacy" heading="Privacy" items={PRIVACY} />
            <Section id="terms" heading="Terms of use" items={TERMS} />
          </div>

          <p className="mt-12 border-t pt-8 text-[14px] leading-relaxed text-[var(--violet-deep)]/70" style={{ borderColor: "rgba(141,109,204,0.2)" }}>
            Questions? Open an issue on{" "}
            <a href="https://github.com/menoid-wallet" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--violet-deep)] underline-offset-4 hover:underline">
              GitHub
            </a>{" "}
            or message{" "}
            <a href="https://x.com/menoid_project" target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--violet-deep)] underline-offset-4 hover:underline">
              @menoid_project
            </a>{" "}
            on X. How it all works is in the{" "}
            <a href={DOCS_URL} className="font-semibold text-[var(--violet-deep)] underline-offset-4 hover:underline">
              docs
            </a>
            .
          </p>
        </div>

        <p className="mt-8 text-center font-mono text-[11px] uppercase tracking-[0.24em] text-[var(--violet-deep)]/45">
          © {new Date().getFullYear()} Menoid · Compliance-friendly multichain privacy layer
        </p>
      </article>
    </main>
  );
}
