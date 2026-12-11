"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageContainer } from "@/components/page-container";

export interface SectionNavItem {
  label: string;
  href: string;
}

export interface SectionNavGroup {
  title?: string;
  items: SectionNavItem[];
}

function SectionNav({ title, groups, pathname }: { title: string; groups: SectionNavGroup[]; pathname: string }) {
  return (
    <nav aria-label={title} className="space-y-6">
      {groups.map((group, index) => (
        <div key={group.title ?? index} className="space-y-1.5">
          {group.title ? <p className="px-3 text-sm font-semibold text-foreground">{group.title}</p> : null}
          <ul className="space-y-0.5">
            {group.items.map((item) => {
              const active = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-3 py-1.5 text-[0.9375rem] ${active ? "bg-muted font-semibold text-foreground" : "text-muted-foreground"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}

/** A docs section: its pages listed beside the content on wide screens, in a disclosure above it on small ones. */
export function SectionLayout({ title, groups, children }: { title: string; groups: SectionNavGroup[]; children: React.ReactNode }) {
  const pathname = usePathname();
  const current = groups.flatMap((group) => group.items).find((item) => item.href === pathname);

  return (
    <PageContainer width="wide" className="pb-16">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
            <p className="mb-5 px-3 font-display text-xl font-semibold text-foreground">{title}</p>
            <SectionNav title={title} groups={groups} pathname={pathname} />
          </div>
        </aside>

        <details className="surface px-5 py-4 lg:hidden">
          <summary className="cursor-pointer list-none font-semibold text-foreground">
            {title}
            {current ? <span className="font-normal text-muted-foreground">: {current.label}</span> : null}
          </summary>
          <div className="pt-4">
            <SectionNav title={title} groups={groups} pathname={pathname} />
          </div>
        </details>

        <div className="min-w-0">{children}</div>
      </div>
    </PageContainer>
  );
}
