"use client";

import { usePathname } from "next/navigation";
import { PortfolioChipFilter } from "@medialane/ui/portfolio-chip-filter";
import { PageContainer } from "@/components/page-container";

const LEARN_NAV = [
  { label: "Overview",               href: "/learn" },
  { label: "Integrity Web",          href: "/learn/integrity-web" },
  { label: "NFTs",                   href: "/learn/nft" },
  { label: "Blockchain",             href: "/learn/blockchain" },
  { label: "Zero Knowledge",         href: "/learn/zero-knowledge" },
  { label: "Privacy",                href: "/learn/privacy" },
  { label: "Programmable IP",        href: "/learn/programmable-ip" },
  { label: "Tokenization",           href: "/learn/tokenization" },
  { label: "Services",               href: "/learn/services" },
  { label: "Identity",               href: "/learn/identity" },
  { label: "Media Wallet",           href: "/learn/media-wallet" },
  { label: "Creator Launchpad",      href: "/learn/creator-launchpad" },
  { label: "Coin",                  href: "/learn/creator-coin" },
  { label: "Marketplace",            href: "/learn/marketplace" },
  { label: "AI Agent Payments",      href: "/learn/agent-payments" },
  { label: "POP Protocol",           href: "/learn/pop-protocol" },
  { label: "NFT Drop",        href: "/learn/collection-drop" },
  { label: "Limited Edition NFT",     href: "/learn/ip-collection-1155" },
  { label: "IP Tickets",             href: "/learn/ip-tickets" },
  { label: "IP Club",                href: "/learn/ip-club" },
  { label: "IP Sponsorship",         href: "/learn/ip-sponsorship" },
  { label: "Data Tokenization",      href: "/learn/data-tokenization" },
  { label: "IP Ticketing",           href: "/learn/ip-ticketing" },
  { label: "Certificate Emission",   href: "/learn/certificate-emission" },
  { label: "NFT Remix",    href: "/learn/remix" },
  { label: "Web3 & Starknet",        href: "/learn/web3" },
  { label: "Protecting IP",           href: "/learn/protect-your-ip" },
  { label: "Programmable Licensing", href: "/learn/programmable-licensing" },
];

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <PageContainer width="wide" className="pb-16">
      <div className="pb-6">
        <p className="text-base font-semibold uppercase tracking-widest text-primary/70 mb-2">Education</p>
        <h1 className="text-2xl font-bold">Learn</h1>
        <p className="text-muted-foreground mt-1 text-base max-w-xl">
          Understand IP ownership, blockchain technology, and how Medialane works.
        </p>
      </div>

      <div className="py-4">
        <PortfolioChipFilter
          options={LEARN_NAV.map((item) => ({ key: item.href, href: item.href, label: item.label }))}
          value={pathname}
          onChange={() => {}}
          showAll={false}
        />
      </div>

      <div className="pt-2">{children}</div>
    </PageContainer>
  );
}
