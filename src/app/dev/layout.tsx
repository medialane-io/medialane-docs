import { SectionLayout, type SectionNavGroup } from "@/components/docs/section-layout";
import { DOCS_NAV } from "@/lib/docs-nav";

const pick = (hrefs: string[]) =>
  hrefs.map((href) => {
    const item = DOCS_NAV.find((entry) => entry.href === href);
    if (!item) throw new Error(`The developer menu has no page ${href}`);
    return { label: item.label, href: item.href };
  });

const DEV_NAV: SectionNavGroup[] = [
  { items: [{ label: "Overview", href: "/dev" }] },
  { title: "Build", items: pick(["/dev/architecture", "/dev/protocol", "/dev/sdk", "/dev/api", "/dev/contracts"]) },
  { title: "Guides", items: pick(["/dev/developers", "/dev/agents"]) },
  { title: "Platform", items: pick(["/dev/security", "/dev/fees", "/dev/governance"]) },
];

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <SectionLayout title="Developers" groups={DEV_NAV}>
      {children}
    </SectionLayout>
  );
}
