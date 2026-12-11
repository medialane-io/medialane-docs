import type { Metadata } from "next";
import { Coins, Layers, DollarSign, Users } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/tokenization" },
  title: "Tokenization | Learn",
  description: "What tokenization means for intellectual property: turning creative works into tradeable digital assets.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Tokenization | Medialane Learn",
    description: "What tokenization means for intellectual property: turning creative works into tradeable digital assets.",
    url: "https://docs.medialane.io/learn/tokenization",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Tokenization | Medialane Learn",
    description: "What tokenization means for intellectual property: turning creative works into tradeable digital assets.",
  },
};

export default function TokenizationPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Tokenization</h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          Tokenization is the process of representing a real-world asset (ownership, rights, or value)
          as a digital token on a blockchain. For creators, tokenization transforms intellectual property
          from a vague legal concept into a specific, tradeable, programmable asset.
        </p>
      </div>

      <div className="surface p-6 space-y-4">
        <h3 className="font-display font-semibold">What Gets Tokenized on Medialane?</h3>
        <div className="space-y-3">
          {[
            { label: "Ownership", desc: "The right to claim authorship and control over an IP asset, represented as an NFT in a wallet." },
            { label: "Licenses", desc: "Specific usage rights (commercial, derivative, distribution) encoded in a programmable license attached to the token." },
            { label: "Royalties", desc: "Creators define royalty terms (percentage and recipient) for secondary sales. Medialane's marketplace pays them on-chain at settlement via EIP-2981; third-party marketplaces honor them at their discretion." },
            { label: "Credentials", desc: "Participation records (POP Protocol): proof of attending an event, joined a community, or reached a milestone." },
          ].map(({ label, desc }) => (
            <div key={label} className="flex items-start gap-3">
              <span className="text-sm font-semibold text-foreground shrink-0 pt-0.5 w-20">{label}</span>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold">Why Tokenization Matters for Creators</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: DollarSign, title: "New Revenue Streams", desc: "Sell primary rights, license specific uses independently, and earn royalties on secondary sales: an open-ended set of ways to monetize one work." },
            { icon: Users, title: "Global Liquidity", desc: "A tokenized IP asset can be listed on a marketplace accessible by anyone, anywhere, with no gallery representation or publisher deal required." },
            { icon: Coins, title: "Shared Editions", desc: "Multi-edition (ERC-1155) collections let many collectors own editions of the same work, broadening participation without a gallery or publisher." },
            { icon: Layers, title: "Interoperable by Standards", desc: "Tokenized IP follows open NFT standards (ERC-721 / ERC-1155), so it travels across the wider ecosystem and is never locked into one platform." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="surface p-5 space-y-3">
              <div className="h-9 w-9 rounded-lg bg-primary flex items-center justify-center">
                <Icon className="h-4 w-4 text-white" />
              </div>
              <h4 className="font-semibold text-base">{title}</h4>
              <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="surface p-6 space-y-3">
        <h3 className="font-display font-semibold">Tokenization on Medialane</h3>
        <p className="text-base text-muted-foreground leading-relaxed">
          Minting an NFT on Medialane registers the IP on the Mediolano protocol,
          attaches programmable license terms, and creates a verifiable ownership record aligned
          with the Berne Convention.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Tokenized IP lives in the owner&apos;s portfolio, can be listed on the marketplace, licensed
          to other creators, or passed to the next generation of owners, with the authorship record
          and license terms permanently attached and publicly readable.
        </p>
      </div>

    </div>
  );
}
