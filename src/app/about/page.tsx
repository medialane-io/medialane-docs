import type { Metadata } from "next";
import Link from "next/link";
import {
  Lock, Zap, Unlock, Bot, Users, BookOpen,
  Database, Package, Monitor,
  ExternalLink, Shield,
} from "lucide-react";
import { PageContainer } from "@/components/page-container";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/about" },
  title: "About",
  description: "Medialane is a monetization hub for the creative economy: turn intellectual property into revenue streams with full sovereignty. Open, permissionless, immutable. Live on Starknet.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "About | Medialane",
    description: "Medialane is a monetization hub for the creative economy: turn intellectual property into revenue streams with full sovereignty. Open, permissionless, immutable. Live on Starknet.",
    url: "https://docs.medialane.io/about",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "About | Medialane",
    description: "Medialane is a monetization hub for the creative economy: turn intellectual property into revenue streams with full sovereignty. Open, permissionless, immutable. Live on Starknet.",
  },
};

const HUBS = [
  {
    label: "Launchpad",
    desc: "Structure capital from IP: NFT drops, limited edition NFTs, memberships, tickets, commissions, coins, and more. New product types are added as services, so the ways to monetize stay open-ended.",
    href: "/learn/creator-launchpad",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    border: "border-border",
  },
  {
    label: "Marketplace",
    desc: "Buy, sell, auction, license, and remix tokenized assets. Atomic settlement: payment and asset move in one transaction, or both revert.",
    href: "/learn/marketplace",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
    border: "border-border",
  },
];

const SERVICE_LINKS = [
  { href: "/learn/services", label: "Services model" },
  { href: "/learn/creator-launchpad", label: "Creator Launchpad" },
  { href: "/learn/collection-drop", label: "NFT Drops" },
  { href: "/learn/ip-collection-1155", label: "Limited Edition NFTs" },
  { href: "/learn/pop-protocol", label: "POP Protocol" },
  { href: "/learn/ip-tickets", label: "IP Tickets" },
  { href: "/learn/ip-club", label: "IP Club" },
  { href: "/learn/ip-sponsorship", label: "IP Sponsorship" },
];

const LAYERS = [
  {
    num: "01",
    label: "Chain",
    icon: Lock,
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    desc: "Immutable Cairo contracts on Starknet. The source of truth. The rules are fixed once deployed.",
  },
  {
    num: "02",
    label: "Indexer",
    icon: Database,
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    desc: "Reads chain events, builds a queryable cache. Drop the database and it rebuilds from scratch.",
  },
  {
    num: "03",
    label: "SDK",
    icon: Package,
    color: "text-brand-orange",
    bg: "bg-brand-orange",
    desc: "Typed interface + service registry. Everything the app does, the SDK exposes.",
  },
  {
    num: "04",
    label: "Apps",
    icon: Monitor,
    color: "text-brand-rose",
    bg: "bg-brand-rose",
    desc: "medialane.io and every app built on it. Views, UX, fees. Cannot override what the contracts say.",
  },
];

const DESIGN_CHOICES = [
  {
    icon: Lock,
    title: "Fixed rules",
    desc: "The contracts ship without an owner role, an upgrade path, or an emergency pause. Once deployed, the rules are fixed, including for us.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
  {
    icon: Zap,
    title: "Atomic settlement",
    desc: "Sales settle via atomic swap. The marketplace contract never holds buyer funds; the payment and the NFT transfer in the same transaction, or both revert.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
  {
    icon: Unlock,
    title: "Open access",
    desc: "Any wallet can mint, list, make offers, and deploy collections. The contract level runs without a whitelist, an application process, or content moderation.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    icon: Bot,
    title: "AI agents as first-class users",
    desc: "The contracts make no distinction between a human and an AI agent: same API, same fees, same protocol capabilities, on the standard integration path.",
    color: "text-brand-rose",
    bg: "bg-brand-rose",
  },
  {
    icon: Users,
    title: "Community governance",
    desc: "The MDLN token gives holders voting rights on Snapshot. The 1% platform marketplace fee flows to the creators fund, with allocation governed by token holders.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
  {
    icon: BookOpen,
    title: "Everything is auditable",
    desc: "All contracts, the TypeScript SDK, and the indexer are open source. The deployed contract addresses are public. Anyone can verify what the code does before using it.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
];

const STARKNET_REASONS = [
  { label: "Hash-based proofs", desc: "ZK-STARK proofs rely on hash functions, not elliptic curves, and no known quantum attack breaks them." },
  { label: "No trusted setup", desc: "No ceremony that could be compromised. The security is fully transparent and verifiable by anyone." },
  { label: "Account abstraction", desc: "Native AA means session keys, gasless UX, and smart wallet capabilities at the protocol level." },
  { label: "Verifiable computation", desc: "Every transaction is backed by a validity proof: math, not trust." },
];

export default function AboutPage() {
  return (
    <PageContainer className="space-y-16">

      <div className="relative overflow-hidden surface p-10 sm:p-14 space-y-5">
        <div className="w-[500px] h-[500px] -top-32 -right-20" style={{ position: "absolute" }} />
        <div className="w-[300px] h-[300px] bottom-0 left-0" style={{ position: "absolute" }} />
        <div className="relative space-y-5">
          <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
            <span className="">Medialane</span> <br />an open hub for monetizing IP.
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
            Medialane is a monetization hub for the creative economy. Humans, organizations,
            and AI agents turn intellectual property into revenue streams. Medialane is open and permissionless, runs on immutable contracts, builds on Mediolano&apos;s zero-fee tokenization, and is live on Starknet.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="https://medialane.io"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium"
            >
              Start creating <ExternalLink className="h-4 w-4" />
            </a>
            <Link
              href="/dev"
              className="inline-flex items-center gap-2 border border-border bg-background px-5 py-2.5 rounded-full text-sm font-medium"
            >
              Developer docs
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Two hubs, one protocol.</h2>
          <p className="text-muted-foreground leading-relaxed max-w-2xl">
            Medialane builds a commercial layer on Mediolano&apos;s zero-fee, Berne-aligned
            tokenization: two integrated hubs, expressed through one open protocol.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {HUBS.map(({ label, desc, href, color, border }) => (
            <Link key={label} href={href} className={`surface p-6 space-y-2`}>
              <p className="font-semibold text-base text-foreground">{label}</p>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
              <p className="text-xs font-semibold text-foreground">Learn more</p>
            </Link>
          ))}
        </div>
        <div className="space-y-2">
          <p className="text-base text-muted-foreground">
            The protocol grows by adding <span className="text-foreground font-medium">services</span>,
            an open, extensible set of monetization primitives, never a fixed menu. A few of them:
          </p>
          <div className="flex flex-wrap gap-2">
            {SERVICE_LINKS.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-sm px-3.5 py-1.5 rounded-full border border-border bg-card"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Four layers. Authority flows downward.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Contracts set immutable rules. The indexer reads the chain. The SDK gives builders
            a typed interface. Apps are where creators work. Nothing at the top overrides
            what the bottom says.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {LAYERS.map(({ num, label, icon: Icon, color, bg, desc }) => (
            <div key={num} className="surface p-5 space-y-2">
              <div className="flex items-center gap-2">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center ${bg}`}>
                  <Icon className={`h-4 w-4 text-white`} />
                </div>
                <span className="text-xs font-mono text-muted-foreground">{num}</span>
                <p className="font-semibold text-base text-foreground">{label}</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
        <p className="text-base text-muted-foreground">
          See the full{" "}
          <Link href="/dev/architecture" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Architecture documentation</Link>
          {" "}for the rebuild test, six core primitives, and the protocol vs. platform distinction.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">The foundation matters.</h2>
          <p className="text-muted-foreground leading-relaxed">
            Medialane is built on Starknet because its cryptographic properties fit the
            bigger vision: hash-based proofs, no trusted setup, and account
            abstraction at the protocol level.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {STARKNET_REASONS.map(({ label, desc }) => (
            <div key={label} className="surface p-5 space-y-1">
              <p className="font-bold text-base text-brand-purple">{label}</p>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="surface p-8 space-y-4">
        <h2 className="font-display text-xl font-semibold">Starknet-first. Designed for more.</h2>
        <p className="text-muted-foreground leading-relaxed">
          The Medialane protocol runs on Starknet today. The Medialane DAO is deployed on
          Ethereum for security and liquidity, with MDLN bridgeable to Starknet via
          StarkGate, the same model used by the STRK token.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          The long-term arc is toward fully chain-agnostic, censorship-resistant infrastructure.
          Starknet&apos;s ZK proofs and account abstraction are the architectural properties
          that make that possible.
        </p>
        <p className="text-base text-muted-foreground">
          See{" "}
          <Link href="/dao/token" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">MDLN Token</Link>
          {" "}for the Ethereum deployment and bridge details, and{" "}
          <Link href="/dev/architecture" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Architecture</Link>
          {" "}for the protocol roadmap.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Why it&apos;s built this way.</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {DESIGN_CHOICES.map(({ icon: Icon, title, desc, color, bg }) => (
            <div key={title} className="surface p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${bg}`}>
                  <Icon className={`h-5 w-5 text-white`} />
                </div>
                <p className="font-semibold text-base text-foreground">{title}</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="surface p-8 space-y-4">
        <div className="flex items-center gap-3">
          <Shield className="h-5 w-5 text-primary" />
          <p className="font-semibold text-foreground">The Integrity Web</p>
        </div>
        <p className="text-muted-foreground leading-relaxed">
          The Integrity Web is a set of ten axioms that define what trustworthy digital
          infrastructure must implement at the architectural level. Medialane treats them
          as engineering constraints and design requirements.
        </p>
        <Link
          href="/learn/integrity-web"
          className="inline-flex items-center gap-2 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
        >
          Read the ten axioms and how Medialane applies them
        </Link>
      </div>

    </PageContainer>
  );
}
