import { Urbanist } from "next/font/google";
import { SiteFooter as MedialaneSiteFooter } from "@medialane/ui/site-footer";
import type { SiteFooterLink, SiteFooterLinkGroup } from "@medialane/ui/data/site-footer";
import { NAV_COMMANDS } from "@/lib/nav-commands";

/** The heading font of the other Medialane sites, set on the footer only so the docs pages keep theirs. */
const urbanist = Urbanist({ subsets: ["latin"], display: "swap", variable: "--font-display" });

const NAV_LINKS = new Map(NAV_COMMANDS.flatMap(({ items }) => items).map(({ id, label, href }) => [id, { label, href: href ?? "/" }]));

const navLinks = (ids: string[]): SiteFooterLink[] =>
  ids.map((id) => {
    const link = NAV_LINKS.get(id);
    if (!link) throw new Error(`The command menu has no item ${id}`);
    return link;
  });

/** The docs menus, taken from its command menu. */
const DOCS_FOOTER_LINK_GROUPS: SiteFooterLinkGroup[] = [
  { title: "Learn", links: navLinks(["learn-index", "learn-nft", "learn-programmable-ip", "learn-tokenization", "learn-creator-launchpad", "learn-marketplace"]) },
  { title: "Developers", links: navLinks(["docs-index", "docs-architecture", "docs-contracts", "docs-sdk", "docs-api", "docs-agents"]) },
  { title: "DAO", links: navLinks(["dao-about", "dao-constitution", "dao-governance", "dao-token", "dao-airdrop"]) },
  { title: "Guidelines", links: navLinks(["guidelines-community", "guidelines-user-guidelines", "guidelines-compliance", "support", "links", "knowledge-index"]) },
];

const DOCS_FOOTER_BOTTOM_LINKS: SiteFooterLink[] = [
  { label: "Terms", href: "/guidelines/terms" },
  { label: "Privacy", href: "/guidelines/privacy" },
];

export function SiteFooter() {
  return (
    <div className={`mt-auto ${urbanist.variable}`}>
      <MedialaneSiteFooter linkGroups={DOCS_FOOTER_LINK_GROUPS} bottomLinks={DOCS_FOOTER_BOTTOM_LINKS} />
    </div>
  );
}
