import { SectionLayout, type SectionNavGroup } from "@/components/docs/section-layout";

const LEARN_NAV: SectionNavGroup[] = [
  { items: [{ label: "Overview", href: "/learn" }] },
  {
    title: "Foundations",
    items: [
      { label: "Integrity Web", href: "/learn/integrity-web" },
      { label: "Blockchain", href: "/learn/blockchain" },
      { label: "Web3 & Starknet", href: "/learn/web3" },
      { label: "NFTs", href: "/learn/nft" },
      { label: "Zero Knowledge", href: "/learn/zero-knowledge" },
      { label: "Privacy", href: "/learn/privacy" },
    ],
  },
  {
    title: "Intellectual property",
    items: [
      { label: "Programmable IP", href: "/learn/programmable-ip" },
      { label: "Programmable Licensing", href: "/learn/programmable-licensing" },
      { label: "Protecting IP", href: "/learn/protect-your-ip" },
      { label: "Tokenization", href: "/learn/tokenization" },
      { label: "NFT Remix", href: "/learn/remix" },
    ],
  },
  {
    title: "Accounts",
    items: [
      { label: "Identity", href: "/learn/identity" },
      { label: "Media Wallet", href: "/learn/media-wallet" },
    ],
  },
  {
    title: "Launchpad",
    items: [
      { label: "Creator Launchpad", href: "/learn/creator-launchpad" },
      { label: "Services", href: "/learn/services" },
      { label: "Coin", href: "/learn/creator-coin" },
      { label: "NFT Drop", href: "/learn/collection-drop" },
      { label: "Limited Edition NFT", href: "/learn/ip-collection-1155" },
      { label: "POP Protocol", href: "/learn/pop-protocol" },
      { label: "IP Tickets", href: "/learn/ip-tickets" },
      { label: "IP Club", href: "/learn/ip-club" },
      { label: "IP Sponsorship", href: "/learn/ip-sponsorship" },
      { label: "Data Tokenization", href: "/learn/data-tokenization" },
      { label: "IP Ticketing", href: "/learn/ip-ticketing" },
      { label: "Certificate Emission", href: "/learn/certificate-emission" },
    ],
  },
  {
    title: "Markets",
    items: [
      { label: "Marketplace", href: "/learn/marketplace" },
      { label: "AI Agent Payments", href: "/learn/agent-payments" },
    ],
  },
];

export default function LearnLayout({ children }: { children: React.ReactNode }) {
  return (
    <SectionLayout title="Learn" groups={LEARN_NAV}>
      {children}
    </SectionLayout>
  );
}
