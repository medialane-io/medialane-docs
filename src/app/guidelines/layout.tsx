import { SectionLayout, type SectionNavGroup } from "@/components/docs/section-layout";

const GUIDELINES_NAV: SectionNavGroup[] = [
  {
    items: [
      { label: "Overview", href: "/guidelines" },
      { label: "Community", href: "/guidelines/community" },
      { label: "User Guidelines", href: "/guidelines/user-guidelines" },
      { label: "Terms of Use", href: "/guidelines/terms" },
      { label: "Privacy Policy", href: "/guidelines/privacy" },
      { label: "Campaign Terms", href: "/guidelines/campaign-terms" },
      { label: "Compliance", href: "/guidelines/compliance" },
    ],
  },
];

export default function GuidelinesLayout({ children }: { children: React.ReactNode }) {
  return (
    <SectionLayout title="Guidelines" groups={GUIDELINES_NAV}>
      {children}
    </SectionLayout>
  );
}
