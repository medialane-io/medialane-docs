import { SectionLayout, type SectionNavGroup } from "@/components/docs/section-layout";

const DAO_NAV: SectionNavGroup[] = [
  {
    items: [
      { label: "About DAO", href: "/dao" },
      { label: "Constitution", href: "/dao/constitution" },
      { label: "Governance Charter", href: "/dao/governance" },
      { label: "MDLN Token", href: "/dao/token" },
      { label: "Creator's Airdrop", href: "/dao/airdrop" },
    ],
  },
];

export default function DAOLayout({ children }: { children: React.ReactNode }) {
  return (
    <SectionLayout title="Medialane DAO" groups={DAO_NAV}>
      {children}
    </SectionLayout>
  );
}
