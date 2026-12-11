import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageContainer } from "@/components/page-container";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/links" },
  title: "Links",
  description: "Connect with Medialane: official social media, community channels, and developer resources.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Links | Medialane",
    description: "Connect with Medialane: official social media, community channels, and developer resources.",
    url: "https://docs.medialane.io/links",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Links | Medialane",
    description: "Connect with Medialane: official social media, community channels, and developer resources.",
  },
};

const LINKS = [
  {
    category: "Social",
    items: [
      {
        name: "X (Twitter)",
        handle: "@medialane_io",
        description: "Platform updates, ecosystem news, and community highlights.",
        url: "https://x.com/medialane_io",
        color: "text-foreground",
        bg: "bg-muted",
      },
      {
        name: "Telegram",
        handle: "IntegrityWeb",
        description: "Join the Integrity Web community: creators, developers, and collectors.",
        url: "https://t.me/IntegrityWeb",
        color: "text-brand-blue",
        bg: "bg-brand-blue",
      },
    ],
  },
  {
    category: "Content",
    items: [
      {
        name: "YouTube",
        handle: "@medialane",
        description: "Tutorials, platform walkthroughs, and ecosystem interviews.",
        url: "https://youtube.com/@medialane",
        color: "text-brand-rose",
        bg: "bg-brand-rose",
      },
    ],
  },
  {
    category: "Developers",
    items: [
      {
        name: "GitHub: medialane-io",
        handle: "medialane-io",
        description: "Open-source contracts, SDK, and protocol repositories.",
        url: "https://github.com/medialane-io",
        color: "text-foreground",
        bg: "bg-muted",
      },
      {
        name: "NPM: @medialane/sdk",
        handle: "@medialane/sdk",
        description: "The official TypeScript SDK for the Medialane platform.",
        url: "https://www.npmjs.com/package/@medialane/sdk",
        color: "text-brand-orange",
        bg: "bg-brand-orange",
      },
    ],
  },
  {
    category: "Governance",
    items: [
      {
        name: "Snapshot",
        handle: "medialane.eth",
        description: "Off-chain governance voting for Medialane DAO proposals.",
        url: "https://snapshot.org/#/s:medialane.eth",
        color: "text-brand-purple",
        bg: "bg-brand-purple",
      },
    ],
  },
];

export default function LinksPage() {
  return (
    <PageContainer width="narrow" className="space-y-14">

      <div className="space-y-4">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">
          Official <span className="">Links</span>
        </h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          All official Medialane channels, social profiles, and developer resources in one place.
        </p>
      </div>

      <div className="space-y-10">
        {LINKS.map(({ category, items }) => (
          <div key={category} className="space-y-3">
            <h2 className="font-display text-xs font-semibold text-muted-foreground">{category}</h2>
            <div className="space-y-2">
              {items.map(({ name, handle, description, url, color, bg }) => (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface p-4 flex items-center gap-4"
                >
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
                    <ExternalLink className={`h-4 w-4 text-white`} />
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <p className="font-semibold text-base">{name}</p>
                    <p className="text-base text-muted-foreground">{description}</p>
                  </div>
                  <span className="text-xs font-mono shrink-0 hidden sm:block text-muted-foreground">
                    {handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="surface p-4 text-sm text-muted-foreground">
        <strong className="text-foreground">Verify before clicking.</strong> Medialane only operates through the links above.
        Medialane will never DM anyone asking for seed phrases, private keys, or funds. Unsolicited messages claiming to be Medialane are scams.
      </div>

    </PageContainer>
  );
}
