import type { NavCommandGroup } from "@medialane/ui/nav-command-menu";
import {
  Zap, Info, LayoutGrid, BookOpen, FileCode2, FileCheck, LifeBuoy,
  Building2, Link2, Search,
  Image, Globe, Lock, Code2, Coins, Rocket, Store, Award, Package, Trophy,
  Layers, GitBranch, Shield, FileText, Ticket, Handshake,
  Users, User, Eye, Scale, Scroll, Vote, Network, Bot,
  Terminal, Landmark, Megaphone, KeyRound,
} from "lucide-react";
import { CANONICAL } from "./canonical";

export const NAV_COMMANDS: NavCommandGroup[] = [
  {
    items: [
      { id: "start", label: "Start", icon: Zap,        href: "/",     keywords: ["home", "frontpage", "main"] },
      { id: "about", label: "About", icon: Info,       href: "/about", keywords: ["medialane", "platform"] },
      { id: "apps",  label: "Apps",  icon: LayoutGrid, href: "/apps",  keywords: ["dapp", "io", "portal"] },
    ],
  },
  {
    heading: "Learn",
    items: [
      { id: "learn-index",                   label: "Learn overview",          icon: BookOpen,   href: "/learn",                          keywords: ["learn", "guides", "intro"] },
      { id: "learn-nft",                     label: "What is an NFT?",         icon: Image,      href: "/learn/nft",                      keywords: ["nft", "token", "ip"] },
      { id: "learn-blockchain",              label: "Blockchain",              icon: Globe,      href: "/learn/blockchain",               keywords: ["chain", "starknet", "decentralized"] },
      { id: "learn-zero-knowledge",          label: "Zero Knowledge",          icon: Lock,       href: "/learn/zero-knowledge",           keywords: ["zk", "proofs", "privacy"] },
      { id: "learn-privacy",                 label: "Privacy",                 icon: Eye,        href: "/learn/privacy",                  keywords: ["privacy", "viewing key", "confidential", "sovereignty"] },
      { id: "learn-programmable-ip",         label: "Programmable IP",         icon: Code2,      href: "/learn/programmable-ip",          keywords: ["ip", "smart", "rights"] },
      { id: "learn-tokenization",            label: "Tokenization",            icon: Coins,      href: "/learn/tokenization",             keywords: ["mint", "token", "rwa"] },
      { id: "learn-creator-launchpad",       label: "Creator Launchpad",       icon: Rocket,     href: "/learn/creator-launchpad",        keywords: ["launchpad", "drop", "mint", "create"] },
      { id: "learn-creator-coin",            label: "Coin",                   icon: Coins,      href: "/learn/creator-coin",             keywords: ["coin", "token", "memecoin", "launch", "liquidity"] },
      { id: "learn-marketplace",             label: "Marketplace",             icon: Store,      href: "/learn/marketplace",              keywords: ["trade", "buy", "sell", "orders"] },
      { id: "learn-rewards",                 label: "Rewards",                 icon: Trophy,     href: "/learn/rewards",                  keywords: ["rewards", "xp", "score", "airdrop", "creators fund", "level", "badge"] },
      { id: "learn-agent-payments",          label: "AI Agent Payments",       icon: Bot,        href: "/learn/agent-payments",           keywords: ["agents", "x402", "payments", "micropayments", "ai", "machine"] },
      { id: "learn-pop-protocol",            label: "POP Protocol",            icon: Award,      href: "/learn/pop-protocol",             keywords: ["pop", "proof of participation", "event"] },
      { id: "learn-collection-drop",         label: "NFT Drop",         icon: Package,    href: "/learn/collection-drop",          keywords: ["drop", "timed", "fixed supply"] },
      { id: "learn-ip-collection-1155",      label: "Limited Edition NFT",      icon: Layers,     href: "/learn/ip-collection-1155",       keywords: ["erc1155", "limited edition", "editions", "copies", "multi"] },
      { id: "learn-ip-tickets",              label: "IP Tickets",              icon: Ticket,     href: "/learn/ip-tickets",               keywords: ["ticket", "event", "redeem", "access"] },
      { id: "learn-ip-club",                 label: "IP Club",                 icon: Users,      href: "/learn/ip-club",                  keywords: ["club", "membership", "community", "subscribe"] },
      { id: "learn-data-tokenization",        label: "Data Tokenization",       icon: FileText,   href: "/learn/data-tokenization",        keywords: ["catalog", "archive", "dataset", "license", "ai policy"] },
      { id: "learn-ip-ticketing",            label: "IP Ticketing",            icon: Ticket,     href: "/learn/ip-ticketing",             keywords: ["tickets", "guest list", "event", "admission"] },
      { id: "learn-certificate-emission",    label: "Certificate Emission",    icon: Award,      href: "/learn/certificate-emission",     keywords: ["certificate", "credential", "recipients", "graduates"] },
      { id: "learn-ip-sponsorship",          label: "IP Sponsorship",          icon: Handshake,  href: "/learn/ip-sponsorship",           keywords: ["sponsor", "sponsorship", "bid", "license"] },
      { id: "learn-remix",                   label: "NFT Remix",     icon: GitBranch,  href: "/learn/remix",                    keywords: ["remix", "fork", "attribution"] },
      { id: "learn-protect-your-ip",         label: "Protecting IP",            icon: Shield,     href: "/learn/protect-your-ip",          keywords: ["protect", "rights", "evidence"] },
      { id: "learn-programmable-licensing",  label: "Programmable Licensing",  icon: FileText,   href: "/learn/programmable-licensing",   keywords: ["license", "cc", "license type"] },
      { id: "learn-services",                label: "Services",                icon: Layers,     href: "/learn/services",                 keywords: ["service id", "registry", "capabilities"] },
      { id: "learn-identity",                label: "Identity",                icon: User,       href: "/learn/identity",                 keywords: ["account", "wallet", "profile"] },
      { id: "learn-media-wallet",             label: "Media Wallet",            icon: KeyRound,   href: "/learn/media-wallet",             keywords: ["wallet", "self-custody", "passkey", "account", "non-custodial", "seedless"] },
      { id: "learn-integrity-web",           label: "Integrity Web",           icon: Shield,     href: "/learn/integrity-web",            keywords: ["axioms", "integrity", "philosophy"] },
      { id: "learn-web3",                    label: "Web3",                    icon: Globe,      href: "/learn/web3",                     keywords: ["web3", "decentralized", "intro"] },
    ],
  },
  {
    heading: "Developers",
    items: [
      { id: "docs-index",        label: "Developer hub",         icon: FileCode2, href: "/dev",                keywords: ["dev", "developers", "documentation", "build"] },
      { id: "docs-architecture", label: "Architecture",          icon: Layers,    href: "/dev/architecture",   keywords: ["four-layer", "primitives", "rebuild test"] },
      { id: "docs-protocol",     label: "Protocol",              icon: Network,   href: "/dev/protocol",       keywords: ["events", "indexer", "orders", "service"] },
      { id: "docs-contracts",    label: "Contracts",             icon: FileCode2, href: "/dev/contracts",      keywords: ["addresses", "marketplace", "factory", "starknet"] },
      { id: "docs-sdk",          label: "SDK",                   icon: Package,   href: "/dev/sdk",            keywords: ["@medialane/sdk", "typescript", "starknet"] },
      { id: "docs-api",          label: "API",                   icon: Terminal,  href: "/dev/api",            keywords: ["rest", "endpoints", "backend"] },
      { id: "docs-agents",       label: "Agents",                icon: Bot,       href: "/dev/agents",         keywords: ["ai", "agents", "automation"] },
      { id: "docs-developers",   label: "Developers",            icon: Code2,     href: "/dev/developers",     keywords: ["build", "integrate", "developer guide"] },
      { id: "docs-fees",         label: "Fees",                  icon: Coins,     href: "/dev/fees",           keywords: ["1%", "creators fund", "platform fee"] },
      { id: "docs-security",     label: "Security",              icon: Shield,    href: "/dev/security",       keywords: ["audit", "immutable", "risk"] },
      { id: "docs-governance",   label: "Governance",            icon: Vote,      href: "/dev/governance",     keywords: ["dao", "snapshot", "voting"] },
    ],
  },
  {
    heading: "Guidelines",
    items: [
      { id: "guidelines-community",       label: "Community",       icon: Users,    href: "/guidelines/community",       keywords: ["conduct", "respect"] },
      { id: "guidelines-user-guidelines", label: "User Guidelines", icon: User,     href: "/guidelines/user-guidelines", keywords: ["usage", "rules"] },
      { id: "guidelines-terms",           label: "Terms of Use",    icon: FileText, href: "/guidelines/terms",           keywords: ["tos", "legal"] },
      { id: "guidelines-privacy",         label: "Privacy Policy",  icon: Eye,      href: "/guidelines/privacy",         keywords: ["privacy", "data"] },
      { id: "guidelines-compliance",      label: "Compliance",      icon: Scale,    href: "/guidelines/compliance",      keywords: ["legal", "compliance"] },
      { id: "guidelines-campaign-terms",  label: "Campaign Terms",  icon: Megaphone, href: "/guidelines/campaign-terms",  keywords: ["campaign", "creator fund", "airdrop"] },
    ],
  },
  {
    heading: "DAO",
    items: [
      { id: "dao-about",        label: "About DAO",                  icon: Building2, href: "/dao",              keywords: ["dao", "organization", "governance"] },
      { id: "dao-constitution", label: "Constitution",               icon: Scroll,    href: "/dao/constitution", keywords: ["charter", "rules"] },
      { id: "dao-governance",   label: "Governance Charter",         icon: Landmark,  href: "/dao/governance",   keywords: ["snapshot", "voting"] },
      { id: "dao-token",        label: "MDLN Token",                 icon: Coins,     href: "/dao/token",        keywords: ["mdln", "supply", "token"] },
      { id: "dao-airdrop",      label: CANONICAL.creatorAirdropName, icon: Award,     href: "/dao/airdrop",      keywords: ["airdrop", "creator", "fund"] },
    ],
  },
  {
    heading: "Resources",
    items: [
      { id: "support",         label: "Support",         icon: LifeBuoy, href: "/support", keywords: ["help", "contact"] },
      { id: "links",           label: "Links",           icon: Link2,    href: "/links",   keywords: ["external", "urls"] },
      { id: "knowledge-index", label: "Knowledge Index", icon: Search,   href: "/search",  keywords: ["search", "index", "all pages"] },
    ],
  },
];
