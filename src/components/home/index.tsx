import Link from "next/link";
import {
  BookOpen, FileCode2, LifeBuoy, Info,
  ExternalLink, LayoutGrid, Building2, FileCheck, Link2,
  Rocket, Store, Lock, Infinity as InfinityIcon, ShieldCheck, Bot, Eye,
  Terminal,
} from "lucide-react";
import { PageContainer } from "@/components/page-container";

const HUBS = [
  {
    icon: Rocket,
    name: "Launchpad",
    tagline: "Revenue products from IP",
    description:
      "Turn creative work into revenue products: NFT drops, limited edition NFTs, memberships and subscriptions, tickets, commissions, coins, and more. New product types are added as services, so the ways to monetize stay open-ended.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
  {
    icon: Store,
    name: "Marketplace",
    tagline: "Buy, sell, license, and remix IP",
    description:
      "A secondary exchange for buying, selling, auctioning, licensing, and remixing IP. Atomic settlement: payment and asset move in one transaction, or both revert. Assets stay in the owner's wallet, interoperable with the wider ecosystem, at minimal fees.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
];

const PRINCIPLES = [
  {
    icon: Lock,
    title: "The contract sets the rules",
    description:
      "Immutable Cairo contracts, deployed without an admin key, upgrade path, or pause switch. The rules are fixed for every participant, including Medialane.",
  },
  {
    icon: InfinityIcon,
    title: "Permissionless and open-ended",
    description:
      "Anyone can create, trade, license, build, and integrate. The protocol grows by adding services, an extensible set of monetization primitives.",
  },
  {
    icon: ShieldCheck,
    title: "Real, protected ownership",
    description:
      "Built on Mediolano's zero-fee tokenization and aligned with the Berne Convention, so authorship is recognized across its 181 member countries. Ownership lives in immutable metadata.",
  },
  {
    icon: Bot,
    title: "For humans, organizations, and agents",
    description:
      "Autonomous AI agents are first-class participants: same protocol, same rights, same fees as any person or organization, on the standard integration path.",
  },
  {
    icon: Eye,
    title: "Open and verifiable",
    description:
      "Contracts, the TypeScript SDK, and the indexer are open source; deployed addresses are public. Verify exactly what the code does before trusting it.",
  },
  {
    icon: Building2,
    title: "A public good, DAO-stewarded",
    description:
      "Medialane is protocol-first: the apps are reference clients over a public-good protocol governed by the Medialane DAO and the MDLN token.",
  },
];

const AGENT_PAYMENT_USE_CASES = [
  {
    icon: Bot,
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    title: "Autonomous AI agents",
    description:
      "An agent funds itself, calls the API, and tops up on-chain when credits run low, discovering prices and settling machine-to-machine, with no operator in the loop.",
  },
  {
    icon: Building2,
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    title: "Products & services",
    description:
      "Usage-based access, billed per call. Every payment is on-chain and verifiable.",
  },
  {
    icon: Terminal,
    color: "text-brand-rose",
    bg: "bg-brand-rose",
    title: "Any service that can sign",
    description:
      "Permissionless by design: a wallet keypair is the whole identity. Any script, backend, or device that can sign a transaction can pay and consume the API.",
  },
];

const X402_STEPS = [
  { n: "1", title: "Discover", description: "A machine-readable endpoint publishes prices and payment details; agents read it like code." },
  { n: "2", title: "Call", description: "Hit any endpoint with a key. Out of credits? A standard 402 returns payment instructions." },
  { n: "3", title: "Pay", description: "Send a USDC micropayment on Starknet to the address in the 402, settled on-chain in seconds." },
  { n: "4", title: "Continue", description: "Retry with proof of payment; credits apply and the call goes through. Hold MDLN for a bonus." },
];

const SECTIONS = [
  {
    href: "/learn",
    icon: BookOpen,
    title: "Learn",
    description: "Start here. Programmable IP, licensing, remix, tokenization, and zero-knowledge: the concepts behind the protocol.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
  {
    href: "/dev",
    icon: FileCode2,
    title: "Docs",
    description: "Build on Medialane. Protocol specification, SDK, API reference, smart-contract addresses, and integration guides.",
    color: "text-brand-rose",
    bg: "bg-brand-rose",
  },
  {
    href: "/apps",
    icon: LayoutGrid,
    title: "Apps",
    description: "Use the platform. Creator Launchpad, Marketplace, the Web3 dApp, developer portal, and the DAO.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
  {
    href: "/dao",
    icon: Building2,
    title: "DAO",
    description: "Govern the protocol. Constitution, governance charter, the MDLN token, and treasury.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    href: "/about",
    icon: Info,
    title: "About",
    description: "The vision, the Mediolano substrate, and how the protocol is architected.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    href: "/guidelines",
    icon: FileCheck,
    title: "Guidelines",
    description: "Community standards, user policies, terms, privacy, and compliance.",
    color: "text-primary",
    bg: "bg-primary",
  },
  {
    href: "/support",
    icon: LifeBuoy,
    title: "Support",
    description: "FAQs, troubleshooting, and direct access to the team.",
    color: "text-brand-rose",
    bg: "bg-brand-rose",
  },
  {
    href: "/links",
    icon: Link2,
    title: "Links",
    description: "Official channels: X, YouTube, GitHub, Telegram.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
];

const TOPIC_GROUPS = [
  {
    heading: "Learn",
    color: "text-brand-orange",
    links: [
      { href: "/learn/programmable-ip", label: "Programmable IP" },
      { href: "/learn/programmable-licensing", label: "Licensing" },
      { href: "/learn/remix", label: "Remix" },
      { href: "/learn/tokenization", label: "Tokenization" },
      { href: "/learn/nft", label: "NFTs" },
      { href: "/learn/marketplace", label: "Marketplace" },
      { href: "/learn/agent-payments", label: "AI Agent Payments" },
      { href: "/learn/services", label: "Services" },
      { href: "/learn/identity", label: "Identity" },
      { href: "/learn/protect-your-ip", label: "Protecting IP" },
      { href: "/learn/web3", label: "Web3 & Blockchain" },
      { href: "/learn/zero-knowledge", label: "Zero-Knowledge" },
      { href: "/learn/privacy", label: "Privacy" },
    ],
  },
  {
    heading: "Launchpad & Services",
    color: "text-brand-purple",
    links: [
      { href: "/learn/creator-launchpad", label: "Creator Launchpad" },
      { href: "/learn/collection-drop", label: "NFT Drops" },
      { href: "/learn/ip-collection-1155", label: "Limited Edition NFTs" },
      { href: "/learn/pop-protocol", label: "POP Protocol" },
      { href: "/learn/integrity-web", label: "Integrity Web" },
    ],
  },
  {
    heading: "Build",
    color: "text-brand-rose",
    links: [
      { href: "/dev/protocol", label: "Protocol" },
      { href: "/dev/sdk", label: "SDK" },
      { href: "/dev/api", label: "API Reference" },
      { href: "/dev/contracts", label: "Smart Contracts" },
      { href: "/dev/architecture", label: "Architecture" },
      { href: "/dev/agents", label: "AI Agents" },
      { href: "/dev/developers", label: "Developers" },
      { href: "/dev/fees", label: "Fees" },
      { href: "/dev/security", label: "Security" },
    ],
  },
  {
    heading: "Govern & Policies",
    color: "text-brand-blue",
    links: [
      { href: "/dao", label: "DAO" },
      { href: "/dev/governance", label: "Governance" },
      { href: "/guidelines/compliance", label: "Compliance" },
      { href: "/guidelines/community", label: "Community" },
      { href: "/guidelines/user-guidelines", label: "User Guidelines" },
      { href: "/guidelines", label: "All Guidelines" },
    ],
  },
];

const H2 = "font-display text-[1.7rem] font-semibold leading-[1.12] sm:text-[2rem] lg:text-[2.5rem]";
const LEAD = "text-[1.0625rem] leading-relaxed text-muted-foreground";
const BTN = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium";

function SectionHeading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-2xl space-y-3.5">
      <h2 className={H2}>{title}</h2>
      <p className={LEAD}>{children}</p>
    </div>
  );
}

export function HomePage() {
  return (
    <PageContainer width="wide" className="pt-28 space-y-28">

      <div className="max-w-3xl space-y-7">
        <h1 className="font-display text-5xl font-semibold leading-[1.04] sm:text-6xl lg:text-7xl">
          Medialane documentation
        </h1>

        <p className="text-lg leading-relaxed text-muted-foreground sm:text-xl">
          Medialane lets humans, organizations, and AI agents turn intellectual property
          into revenue streams. It runs on immutable smart contracts on Starknet, and anyone can use it without permission.
        </p>

        <div className="flex flex-wrap gap-3">
          <Link href="/learn" className={`${BTN} bg-primary text-primary-foreground`}>
            <BookOpen className="h-4 w-4" /> Start with the basics
          </Link>
          <Link href="/dev" className={`${BTN} border border-border text-foreground`}>
            <FileCode2 className="h-4 w-4" /> Read the protocol docs
          </Link>
          <a
            href="https://medialane.io"
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN} border border-border text-foreground`}
          >
            Open the app <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      <section className="space-y-9">
        <SectionHeading title="Launchpad and Marketplace">
          Medialane builds a commercial layer on top of Mediolano&apos;s zero-fee,
          Berne-aligned tokenization. Both hubs are permissionless, and both protocols
          are zero-fee; any fee is applied at the platform layer.
        </SectionHeading>

        <div className="grid grid-cols-1 overflow-hidden rounded-[1.75rem] lg:grid-cols-2">
          {HUBS.map(({ icon: Icon, name, tagline, description, bg }) => (
            <div key={name} className={`${bg} space-y-4 p-8 text-white lg:p-10`}>
              <Icon className="h-7 w-7" />
              <div className="space-y-1">
                <h3 className="font-display text-2xl font-semibold">{name}</h3>
                <p className="font-medium">{tagline}</p>
              </div>
              <p className="leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-9">
        <SectionHeading title="How Medialane works">
          A few load-bearing ideas shape everything. They&apos;re what make Medialane a
          protocol creators can rely on, with rules fixed at the contract level.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {PRINCIPLES.map(({ icon: Icon, title, description }) => (
            <div key={title} className="space-y-3">
              <Icon className="h-6 w-6 text-primary" />
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-9">
        <SectionHeading title="Pay-per-call payments for agents">
          Agents are first-class users on Medialane. The API speaks{" "}
          <strong className="text-foreground">x402</strong>, the open HTTP standard for machine
          payments: a request returns a price, the agent pays per call in USDC on Starknet, and
          continues. A wallet keypair serves as the agent&apos;s identity.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-3">
          {AGENT_PAYMENT_USE_CASES.map(({ icon: Icon, title, description, color }) => (
            <div key={title} className="space-y-3">
              <Icon className={`h-6 w-6 ${color}`} />
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {X402_STEPS.map(({ n, title, description }) => (
            <div key={n} className="surface space-y-2 p-6">
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p className="leading-relaxed text-muted-foreground">{description}</p>
            </div>
          ))}
        </div>

        <Link href="/dev/agents" className={`${BTN} bg-primary text-primary-foreground`}>
          <Bot className="h-4 w-4" /> Read the agent quickstart
        </Link>
      </section>

      <section className="space-y-9">
        <SectionHeading title="Explore the hub">
          Everything needed to understand, build on, and use Medialane.
        </SectionHeading>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {SECTIONS.map(({ href, icon: Icon, title, description, bg }) => (
            <Link key={href} href={href} className="surface flex items-start gap-4 p-6">
              <span className={`icon-tile h-11 w-11 ${bg}`}>
                <Icon className="h-5 w-5" />
              </span>
              <span className="min-w-0 space-y-1">
                <span className="block font-display text-lg font-semibold text-foreground">{title}</span>
                <span className="block leading-relaxed text-muted-foreground">{description}</span>
              </span>
            </Link>
          ))}
        </div>

        <div className="space-y-6 pt-6">
          <h3 className="font-display text-xl font-semibold">Browse by topic</h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {TOPIC_GROUPS.map(({ heading, links }) => (
              <div key={heading} className="space-y-3">
                <p className="text-sm font-semibold text-foreground">{heading}</p>
                <ul className="space-y-2">
                  {links.map(({ href, label }) => (
                    <li key={href}>
                      <Link href={href} className="text-[0.9375rem] text-muted-foreground">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

    </PageContainer>
  );
}
