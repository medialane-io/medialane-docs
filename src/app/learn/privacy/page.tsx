import type { Metadata } from "next";
import Link from "next/link";
import { Lock, Eye, ShieldCheck, Wallet, Mail, KeyRound } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/privacy" },
  title: "Privacy on Medialane | Learn",
  description:
    "Public authorship, private economics: what stays visible on-chain, what a creator can keep confidential, and why.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Privacy on Medialane | Learn",
    description:
      "Public authorship, private economics: what stays visible on-chain, what a creator can keep confidential, and why.",
    url: "https://docs.medialane.io/learn/privacy",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Privacy on Medialane | Learn",
    description:
      "Public authorship, private economics: what stays visible on-chain, what a creator can keep confidential, and why.",
  },
};

const BY_DESIGN = [
  { icon: Wallet, title: "No account needed", desc: "On starknet.medialane.io you connect a wallet and start. No account, no email." },
  { icon: Mail, title: "Email only for signing in", desc: "On medialane.io your email is used only for signing in and account notices. It is never part of your public profile, and nothing on-chain ties your wallet to it." },
  { icon: KeyRound, title: "Your key stays on your device", desc: "The key is created on your device and is never sent to Medialane." },
];

const ALWAYS_PUBLIC = [
  { title: "Authorship", desc: "Who created a work, and when: timestamped and Berne-verifiable." },
  { title: "Ownership history", desc: "Every transfer of a Medialane asset is on-chain and traceable." },
  { title: "Trade history", desc: "Listings, offers, and settlements are visible on-chain, which is also what keeps trading honest." },
  { title: "License terms", desc: "What a work permits (commercial use, derivatives, AI training) is metadata anyone can read." },
];

const CREATOR_DECIDES = [
  { title: "Earnings", desc: "What a creator makes from sales, subscriptions, or sponsorships." },
  { title: "Supporters", desc: "Who backs a creator: subscribers, sponsors, club members, attendees." },
  { title: "Negotiations", desc: "Terms under discussion before a deal is final: sponsorship bids, license offers." },
];

export default function LearnPrivacyPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Privacy by design</h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          Medialane asks for only what it needs to work, and you choose what you share.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {BY_DESIGN.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="surface p-5 space-y-2">
            <Icon className="h-5 w-5 text-primary" />
            <p className="font-semibold">{title}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-2xl font-semibold">Public Authorship, Private Economics</h2>
        <p className="text-muted-foreground leading-relaxed">
          Medialane is a provenance platform: authorship, ownership, and license terms are the
          product, and they stay public and durable. Privacy on Medialane means something
          narrower and more specific: a creator&apos;s money, audience, and negotiations aren&apos;t
          an open book by default.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="surface p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-brand-blue flex items-center justify-center">
              <Eye className="h-4.5 w-4.5 text-white" />
            </div>
            <p className="font-semibold text-brand-blue">Always public</p>
          </div>
          <ul className="space-y-2">
            {ALWAYS_PUBLIC.map(({ title, desc }) => (
              <li key={title} className="text-sm">
                <span className="font-semibold text-foreground">{title}.</span>{" "}
                <span className="text-muted-foreground">{desc}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="surface p-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
              <Lock className="h-4.5 w-4.5 text-white" />
            </div>
            <p className="font-semibold text-foreground">The creator decides</p>
          </div>
          <ul className="space-y-2">
            {CREATOR_DECIDES.map(({ title, desc }) => (
              <li key={title} className="text-sm">
                <span className="font-semibold text-foreground">{title}.</span>{" "}
                <span className="text-muted-foreground">{desc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="surface p-6 space-y-3">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <p className="font-semibold">Information sovereignty, not secrecy</p>
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">
          This is the Integrity Web&apos;s sixth axiom, <em>Privacy is Power</em>: a creator
          retains ownership of their own information, and cryptographic tools protect that
          ownership. Provenance and trade history stay public because that&apos;s what makes
          ownership provable and trading honest. What a creator earns, or who backs them, stays
          theirs to disclose selectively, much like a business can prove a product is real
          without publishing its bank statement.
        </p>
        <Link href="/learn/integrity-web" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
          Read the ten axioms
        </Link>
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold">A live example: token-gated content</h3>
        <p className="text-base text-muted-foreground leading-relaxed">
          A creator can attach holder-only content to a collection (a video, a link, a file)
          visible only to wallets that actually hold a token from it. The mechanism separates two
          questions:
        </p>
        <div className="surface p-5 font-mono text-xs space-y-2 text-muted-foreground overflow-x-auto">
          <div><span className="text-foreground">1. authenticate</span>: which account is asking? (a platform-layer session)</div>
          <div><span className="text-foreground">2. authorize</span>: does that wallet actually hold a token, read live from the contract?</div>
          <div className="pt-1 text-foreground">Only a request that passes both receives the content.</div>
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">
          The balance check reads the contract directly at request time, never a cached database
          value, and the content URL is never included in any public profile response. If someone
          isn&apos;t a current holder, the request is declined regardless of who they claim to be:
          the on-chain state settles it.
        </p>
        <Link href="/dev/api#gated-content" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
          See the gated-content API
        </Link>
      </div>

    </div>
  );
}
