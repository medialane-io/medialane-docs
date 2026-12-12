import { SiteFooter as MedialaneSiteFooter } from "@medialane/ui/site-footer";
import type { SiteFooterLink, SiteFooterLinkGroup } from "@medialane/ui/data/site-footer";
import { NAV_COMMANDS } from "@/lib/nav-commands";

const NAV_LINKS = new Map(NAV_COMMANDS.flatMap(({ items }) => items).map(({ id, label, href }) => [id, { label, href: href ?? "/" }]));

const navLinks = (ids: string[]): SiteFooterLink[] =>
  ids.map((id) => {
    const link = NAV_LINKS.get(id);
    if (!link) throw new Error(`The command menu has no item ${id}`);
    return link;
  });

/** Every page of the command menu, in its order; the logo links to Start. */
const DOCS_FOOTER_LINK_GROUPS: SiteFooterLinkGroup[] = [
  {
    title: "Learn",
    links: navLinks([
      "learn-index", "learn-nft", "learn-blockchain", "learn-web3", "learn-zero-knowledge", "learn-privacy",
      "learn-programmable-ip", "learn-programmable-licensing", "learn-protect-your-ip", "learn-tokenization",
      "learn-identity", "learn-media-wallet", "learn-funding-your-account", "learn-integrity-web",
    ]),
  },
  {
    title: "Launchpad & services",
    links: navLinks([
      "learn-creator-launchpad", "learn-collection-drop", "learn-ip-collection-1155", "learn-remix", "learn-creator-coin",
      "learn-pop-protocol", "learn-ip-tickets", "learn-ip-club", "learn-marketplace", "learn-rewards",
      "learn-services", "learn-data-tokenization", "learn-ip-ticketing", "learn-certificate-emission", "learn-ip-sponsorship",
      "learn-agent-payments",
    ]),
  },
  {
    title: "Developers",
    links: navLinks([
      "docs-index", "docs-architecture", "docs-protocol", "docs-contracts", "docs-sdk", "docs-api",
      "docs-agents", "docs-developers", "docs-fees", "docs-security", "docs-governance",
    ]),
  },
  { title: "DAO", links: navLinks(["dao-about", "dao-constitution", "dao-governance", "dao-token", "dao-airdrop"]) },
  {
    title: "Guidelines",
    links: navLinks([
      "guidelines-index", "guidelines-community", "guidelines-user-guidelines", "guidelines-terms",
      "guidelines-privacy", "guidelines-compliance", "guidelines-campaign-terms",
    ]),
  },
  { title: "Medialane", links: navLinks(["about", "apps", "support", "contact", "links", "knowledge-index"]) },
];

const DOCS_FOOTER_BOTTOM_LINKS: SiteFooterLink[] = [
  { label: "Terms", href: "/guidelines/terms" },
  { label: "Privacy", href: "/guidelines/privacy" },
];

export function SiteFooter() {
  return (
    <MedialaneSiteFooter linkGroups={DOCS_FOOTER_LINK_GROUPS} bottomLinks={DOCS_FOOTER_BOTTOM_LINKS} />
  );
}
