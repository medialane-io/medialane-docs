import type { Metadata } from "next";
import Link from "next/link";
import {
  ExternalLink, ArrowRight, Zap, Shield, Lock, FileText, Bot,
  BookOpen, Tag, Terminal, Check, Package, GitBranch,
  Store, Sparkles, Code2, Building2, Globe, Ban, Unlock, Crown,
} from "lucide-react";
import { PageContainer } from "@/components/page-container";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/apps" },
  title: "Apps",
  description: "Explore all Medialane applications: marketplace, Web3 dApp, developer portal, and DAO governance.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Apps | Medialane",
    description: "Explore all Medialane applications: marketplace, Web3 dApp, developer portal, and DAO governance.",
    url: "https://docs.medialane.io/apps",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Apps | Medialane",
    description: "Explore all Medialane applications: marketplace, Web3 dApp, developer portal, and DAO governance.",
  },
};

const APPS = [
  {
    name: "Medialane",
    url: "https://medialane.io",
    label: "medialane.io",
    description:
      "The main creator capital markets app and launchpad. Mint, protect, license, and trade creative work: gasless, permissionless, built on Starknet. Includes a built-in Media Wallet, a self-custody account secured by a device passkey.",
    features: [
      "Mint & protect IP as NFTs with programmable licenses",
      "List, buy, and sell in the peer-to-peer marketplace",
      "See every price in USD, side by side with the asset's listed currency",
      "Buy with any token held — the right amount is exchanged automatically as part of the purchase",
      "Launch POP Protocol credential campaigns",
      "Launch NFT Drops with on-chain allowlists",
      "Gasless: passkey sign-in, no seed phrases",
    ],
    tags: ["Marketplace", "NFT Minting", "Creator Launchpad", "POP Protocol", "NFT Drop", "Gasless", "USD Pricing"],
    badge: "Live",
    badgeColor: "bg-muted text-emerald-700 dark:text-emerald-400 border-border",
    accent: "border-border",
    iconBg: "bg-brand-blue",
    iconColor: "text-brand-blue",
    icon: Store,
  },
  {
    name: "Medialane dApp",
    url: "https://starknet.medialane.io",
    label: "starknet.medialane.io",
    description:
      "Web3-native interface for power users and self-custody advocates. Connect any Starknet wallet and interact directly with all platform smart contracts.",
    features: [
      "Connect any Starknet wallet: Ready X, Braavos, Bramble, Cartridge, MetaMask, Xverse and more",
      "Full self-custody: the holder keeps the keys and the assets",
      "See every price in USD, side by side with the asset's listed currency",
      "Buy with any token held — the right amount is exchanged automatically as part of the purchase",
      "Direct smart contract interaction",
      "Session key management and permissions",
      "Access all platform features on-chain",
    ],
    tags: ["Web3", "Self-Custody", "Starknet Wallets", "Smart Contracts", "Session Keys"],
    badge: "Live",
    badgeColor: "bg-muted text-emerald-700 dark:text-emerald-400 border-border",
    accent: "border-border",
    iconBg: "bg-brand-purple",
    iconColor: "text-brand-purple",
    icon: Zap,
  },
  {
    name: "Medialane Portal",
    url: "https://portal.medialane.io",
    label: "portal.medialane.io",
    description:
      "Self-service developer portal for API and SDK access. Generate keys, monitor usage, and use MDLN-boosted quotas. Open to anyone.",
    features: [
      "Create an API key instantly, no approval needed",
      "MDLN token multiplier: up to 2× quota for 5,000 MDLN holders",
      "USDC credit deposits for autonomous AI agent billing (HTTP 402)",
      "Usage dashboard: quota, multiplier, credit balance",
    ],
    tags: ["API Keys", "MDLN Multiplier", "AI Agents", "USDC Credits", "Self-Service"],
    badge: "Live",
    badgeColor: "bg-muted text-emerald-700 dark:text-emerald-400 border-border",
    accent: "border-border",
    iconBg: "bg-brand-orange",
    iconColor: "text-brand-orange",
    icon: Terminal,
  },
  {
    name: "Medialane DAO",
    url: "https://medialane.org",
    label: "medialane.org",
    description:
      "Governance platform for Medialane DAO. Submit proposals, vote with MDLN tokens, delegate power, and participate in shaping the platform's future.",
    features: [
      "Submit and vote on governance proposals",
      "Delegate MDLN voting power to trusted members",
      "Track treasury allocations and disbursements",
      "View proposal history and outcomes",
      "Participate in off-chain Snapshot votes",
    ],
    tags: ["Governance", "MDLN Token", "Voting", "Treasury", "Snapshot"],
    badge: "Coming soon",
    badgeColor: "bg-muted text-muted-foreground border-border",
    accent: "border-border",
    iconBg: "bg-brand-rose",
    iconColor: "text-brand-rose",
    icon: Building2,
  },
];

const PLATFORM_FEATURES = [
  {
    icon: Lock,
    title: "Immutable Contracts",
    description:
      "All core contracts (marketplace, IP registry, royalties) are fully immutable, deployed without admin keys or an upgrade path. The rules live in the code, fixed for every participant including Medialane.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
  {
    icon: Shield,
    title: "IP Protection",
    description:
      "Every asset is anchored to the Mediolano protocol, aligned with the Berne Convention for automatic copyright recognition in 181 countries from the moment of creation.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    icon: Lock,
    title: "Zero-Knowledge Security",
    description:
      "Built on Starknet's ZK-STARK technology. Every transaction is provably valid, verified by hash-based STARK proofs with no trusted setup.",
    color: "text-primary",
    bg: "bg-primary",
  },
  {
    icon: FileText,
    title: "Programmable Licensing",
    description:
      "Define license terms at mint time: commercial rights, derivatives, distribution. Terms are enforced automatically by smart contracts on every trade. Royalties flow instantly.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
  {
    icon: Bot,
    title: "AI Agent Ready",
    description:
      "Autonomous agents are first-class participants. AI entities can register IP, scan licenses, generate derivatives, and participate in the marketplace with full accountability.",
    color: "text-brand-rose",
    bg: "bg-brand-rose",
  },
  {
    icon: BookOpen,
    title: "Open Protocol",
    description:
      "Mediolano (the independent public goods protocol Medialane builds on) is fully open source. Smart contracts, indexer, and SDK are publicly verifiable, so nothing depends on trusting a vendor.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
];

const AUDIENCES = [
  {
    icon: Sparkles,
    title: "For Creators",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    items: [
      "Create an NFT with licensing from any content",
      "Set programmable licenses and royalty rates",
      "Launch collections and timed drops",
      "Issue POP credentials to a community",
      "No gas fees, gasless by default",
    ],
    cta: { label: "Start creating", href: "https://medialane.io", external: true },
  },
  {
    icon: Tag,
    title: "For Collectors",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    items: [
      "Discover unique IP from global creators",
      "Buy with cryptographic provenance on-chain",
      "Trade in a peer-to-peer marketplace",
      "Hold soulbound credentials from events",
      "Support creators through programmable royalties",
      "Multi-currency: STRK, ETH, USDC, USDT, WBTC",
    ],
    cta: { label: "Explore marketplace", href: "https://medialane.io", external: true },
  },
  {
    icon: Code2,
    title: "For Developers",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
    items: [
      "REST API with comprehensive coverage",
      "TypeScript SDK: @medialane/sdk",
      "Open-source Cairo smart contracts",
      "Mediolano protocol: build on the base layer",
      "Portal for API key management and docs",
    ],
    cta: { label: "View developer docs", href: "/dev/developers", external: false },
  },
];

const SC_GUARANTEES = [
  {
    icon: Shield,
    title: "Contract-Executed",
    description:
      "All critical operations (minting, trading, royalty distribution, licensing) execute inside audited Cairo smart contracts on Starknet. The outcome of a submitted transaction is determined by the code.",
    color: "text-brand-blue",
    bg: "bg-brand-blue",
  },
  {
    icon: Ban,
    title: "Censorship Resistance",
    description:
      "IP lives on a decentralised blockchain maintained by many independent participants, so no single operator controls it.",
    color: "text-brand-rose",
    bg: "bg-brand-rose",
  },
  {
    icon: Unlock,
    title: "Permissionless",
    description:
      "Anyone can mint, list, buy, or build on Medialane by calling the contract directly, with no whitelist or approval process sitting in front of it. The Mediolano protocol is open to every creator and developer.",
    color: "text-brand-orange",
    bg: "bg-brand-orange",
  },
  {
    icon: Crown,
    title: "Self-Custody",
    description:
      "NFTs exist in the owner's wallet, not on Medialane's servers. The wallet key is what signs for them. If Medialane's frontend went offline, the assets would remain on-chain and transferable through any other interface.",
    color: "text-brand-purple",
    bg: "bg-brand-purple",
  },
];

const REPOS = [
  {
    name: "medialane-io/medialane-io",
    description: "Main Next.js marketplace app: creator launchpad, marketplace, portfolio.",
    url: "https://github.com/medialane-io/medialane-io",
    label: "medialane-io",
  },
  {
    name: "medialane-io/medialane-contracts",
    description: "Cairo smart contracts: marketplace, IP registry, POP Protocol, NFT Drop, royalties.",
    url: "https://github.com/medialane-io/medialane-contracts",
    label: "medialane-contracts",
  },
  {
    name: "medialane-io/medialane-sdk",
    description: "TypeScript SDK for querying assets, minting, and marketplace integration.",
    url: "https://github.com/medialane-io/medialane-sdk",
    label: "medialane-sdk",
  },
  {
    name: "medialane-io/medialane-ui",
    description: "Shared component library: @medialane/ui on npm. Design system used across all apps.",
    url: "https://github.com/medialane-io/medialane-ui",
    label: "medialane-ui",
  },
];

const INSTALL_COMMANDS = [
  { label: "npm", cmd: "npm install @medialane/sdk" },
  { label: "bun", cmd: "bun add @medialane/sdk" },
  { label: "yarn", cmd: "yarn add @medialane/sdk" },
  { label: "pnpm", cmd: "pnpm add @medialane/sdk" },
];

export default function AppsPage() {
  return (
    <PageContainer className="space-y-20">

      <div className="space-y-5">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
          The Medialane <span className="">Ecosystem</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
          A suite of applications for creators, collectors, developers, and governance
          participants, all built on the Mediolano protocol and Starknet.
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Applications</h2>
          <p className="text-muted-foreground text-base">Four dedicated apps for every participant in the Medialane ecosystem.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {APPS.map((app) => {
            const Icon = app.icon;
            return (
              <div
                key={app.name}
                className={`surface flex flex-col overflow-hidden`}
              >
                <div className={`px-5 pt-5 pb-4 border-b border-border ${app.accent}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${app.iconBg}`}>
                        <Icon className="h-4.5 w-4.5 text-white" />
                      </div>
                      <div>
                        <p className="font-bold text-base">{app.name}</p>
                        <p className="text-xs font-mono text-muted-foreground">{app.label}</p>
                      </div>
                    </div>
                    <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full border shrink-0 ${app.badgeColor}`}>
                      {app.badge}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-4 flex flex-col flex-1">
                  <p className="text-base text-muted-foreground leading-relaxed">{app.description}</p>

                  <ul className="space-y-1.5 flex-1">
                    {app.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm">
                        <Check className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${app.iconColor}`} />
                        <span className="text-muted-foreground">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {app.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {app.badge !== "Coming soon" ? (
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white ${app.iconBg}`}
                    >
                      Open {app.name} <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-muted text-muted-foreground border border-border cursor-not-allowed">
                      Coming soon
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Platform Features</h2>
          <p className="text-muted-foreground text-base">Capabilities shared across every Medialane application.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PLATFORM_FEATURES.map(({ icon: Icon, title, description, color, bg }) => (
            <div key={title} className="surface p-5 space-y-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`h-5 w-5 text-white`} />
              </div>
              <h3 className="font-display font-semibold text-base">{title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="font-display text-2xl font-semibold">Smart Contract Based</h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            Every core operation on Medialane is executed by audited smart contracts on Starknet. That gives the platform four properties.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SC_GUARANTEES.map(({ icon: Icon, title, description, color, bg }) => (
            <div key={title} className="surface p-6 space-y-3">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${bg}`}>
                <Icon className={`h-5 w-5 text-white`} />
              </div>
              <h3 className="font-display font-semibold">{title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
            </div>
          ))}
        </div>

        <div className="surface p-5 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Globe className="h-4 w-4 text-primary shrink-0" />
            <p className="text-base text-muted-foreground">
              <strong className="text-foreground">Verified on-chain.</strong> All Medialane smart contracts are open source,
              publicly audited, and deployed on Starknet mainnet.
            </p>
          </div>
          <a
            href="https://github.com/medialane-io/medialane-contracts"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm shrink-0 font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
          >
            View contracts <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Creators, Collectors, and Builders</h2>
          <p className="text-muted-foreground text-base">Medialane has dedicated tools for each.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {AUDIENCES.map(({ icon: Icon, title, color, bg, items, cta }) => (
            <div key={title} className="surface p-5 space-y-4 flex flex-col">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${bg}`}>
                  <Icon className={`h-4 w-4 text-white`} />
                </div>
                <h3 className="font-display font-semibold text-base">{title}</h3>
              </div>

              <ul className="space-y-1.5 flex-1">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-muted-foreground">
                    <Check className={`h-3 w-3 shrink-0 mt-0.5 ${color}`} />
                    {item}
                  </li>
                ))}
              </ul>

              {cta.external ? (
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${color}`}
                >
                  {cta.label} <ExternalLink className="h-3 w-3" />
                </a>
              ) : (
                <Link
                  href={cta.href}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium ${color}`}
                >
                  {cta.label} <ArrowRight className="h-3 w-3" />
                </Link>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">SDK & Developer Tools</h2>
          <p className="text-muted-foreground text-base">Everything needed to build on top of the Medialane platform.</p>
        </div>

        <div className="surface p-6 space-y-6">
          <div className="flex items-start gap-4">
            <div className="h-11 w-11 rounded-xl bg-primary flex items-center justify-center shrink-0">
              <Package className="h-5 w-5 text-white" />
            </div>
            <div className="space-y-1">
              <p className="font-bold">@medialane/sdk</p>
              <p className="text-base text-muted-foreground leading-relaxed max-w-2xl">
                Open-source TypeScript SDK. Query assets, manage minting, interact with the marketplace,
                and build interfaces on top of the Mediolano protocol. MIT licensed.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {INSTALL_COMMANDS.map(({ label, cmd }) => (
              <div key={label} className="flex items-center gap-3 bg-muted border border-border rounded-lg px-4 py-2.5">
                <span className="text-xs font-mono text-muted-foreground w-8 shrink-0">{label}</span>
                <code className="text-xs font-mono text-foreground truncate">{cmd}</code>
              </div>
            ))}
          </div>

          <div className="bg-muted border border-border rounded-lg p-4 font-mono text-xs space-y-1 text-muted-foreground overflow-x-auto">
            <div><span className="text-foreground">import</span> {"{ MedialaneClient, executeIntent }"} <span className="text-foreground">from</span> <span className="text-brand-orange">&apos;@medialane/sdk/starknet&apos;</span>;</div>
            <div className="pt-1"><span className="text-foreground">const</span> client = <span className="text-foreground">new</span> <span className="text-brand-blue">MedialaneClient</span>{"({ backendUrl, apiKey })"};</div>
            <div className="pt-1"><span className="text-foreground">const</span> token = <span className="text-foreground">await</span> client.api.<span className="text-brand-blue">getToken</span>(<span className="text-brand-orange">&apos;0x1234...&apos;</span>, <span className="text-brand-orange">&apos;42&apos;</span>);</div>
            <div><span className="text-foreground">const</span> {"{ data: intent }"} = <span className="text-foreground">await</span> client.api.<span className="text-brand-blue">createListingIntent</span>(params);</div>
            <div><span className="text-foreground">await</span> <span className="text-brand-blue">executeIntent</span>(provider, signer, client, intent);</div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href="https://www.npmjs.com/package/@medialane/sdk" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              NPM package <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a href="https://github.com/medialane-io/medialane-sdk" target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              GitHub <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <Link href="/dev/sdk" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              Full SDK docs <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/apps" className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              Developer Portal <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-semibold">Open Source</h2>
          <p className="text-muted-foreground text-base">
            All core repositories are public under the{" "}
            <a href="https://github.com/medialane-io" target="_blank" rel="noopener noreferrer"
              className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">medialane-io</a>{" "}
            GitHub organisation.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REPOS.map(({ name, description, url, label }) => (
            <a
              key={name}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="surface p-4 flex items-start gap-3"
            >
              <GitBranch className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
              <div className="space-y-1 flex-1 min-w-0">
                <p className="text-base font-mono font-medium text-foreground truncate">{label}</p>
                <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
              </div>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
            </a>
          ))}
        </div>
      </div>

    </PageContainer>
  );
}
