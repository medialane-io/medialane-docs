import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/programmable-licensing" },
  title: "Programmable Licensing | Learn",
  description: "Medialane's onchain licensing system: license terms in metadata, soft enforcement as the default, the immutable-at-mint invariant, and when contracts enforce.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Programmable Licensing | Learn | Medialane",
    description: "Medialane's onchain licensing system: license terms in metadata, soft enforcement as the default, the immutable-at-mint invariant, and when contracts enforce.",
    url: "https://docs.medialane.io/learn/programmable-licensing",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Programmable Licensing | Learn | Medialane",
    description: "Medialane's onchain licensing system: license terms in metadata, soft enforcement as the default, the immutable-at-mint invariant, and when contracts enforce.",
  },
};

function LicenseRow({ name, description }: { name: string; description: string }) {
  return (
    <div className="surface px-4 py-3 flex items-start gap-3">
      <div>
        <p className="text-base font-semibold text-foreground">{name}</p>
        <p className="text-base text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

const CORE_TRAITS = [
  { trait: "License", desc: "The preset: Creative Commons Attribution-ShareAlike (CC BY-SA, the default), Creative Commons Attribution (CC BY), Creative Commons Zero, Public Domain (CC0), All Rights Reserved, or Custom License." },
  { trait: "Commercial Use", desc: "Whether the work may be used commercially, and by whom." },
  { trait: "Derivatives", desc: "Whether derivative works are permitted, and under what conditions." },
  { trait: "Attribution", desc: "Whether credit to the original creator is required." },
  { trait: "Territory", desc: "Geographic scope of the license: worldwide or specific regions." },
  { trait: "AI Policy", desc: "Explicit declaration on AI training use: allowed, not allowed, or with permission only." },
];

export default function LearnProgrammableLicensingPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Programmable Licensing</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Every IP asset minted on Medialane carries a machine-readable license embedded
          in its on-chain metadata. The terms travel with the asset to any marketplace,
          viewer, or aggregator that reads metadata.
        </p>
      </div>

      <div className="space-y-8">

        <Section title="License as Metadata">
          <p>
            License terms are encoded as plain attributes on the token, the same attribute
            format that any NFT viewer or marketplace reads. This means the
            terms are portable: visible wherever the asset appears, including outside Medialane.
          </p>
          <p>
            Medialane extends the standard NFT metadata baseline with a structured license object.
            Third parties that don&apos;t understand the extension can still read the plain
            attributes. The standard baseline is always the floor and stays fixed there.
          </p>
        </Section>

        <Section title="Soft Enforcement Is the Default">
          <div className="surface bg-muted p-5 space-y-3">
            <p className="font-bold text-foreground">The contract does not revert on license violation.</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Enforcement of license terms is social, legal, and jurisdictional, the same
              mechanisms that enforce traditional copyright. This is intentional: encoding
              jurisdiction-specific law into immutable contracts would make them globally
              unusable. Soft enforcement gives the system worldwide durability.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              The on-chain record is evidence. It establishes what the creator stated, when
              they stated it, and what terms apply. That record is tamper-proof and permanently
              verifiable, exactly what legal enforcement needs, even without
              automatic contract reversion.
            </p>
          </div>
        </Section>

        <Section title="The Six Core Traits">
          <p>
            License terms are expressed as a structured set of attributes. The six core traits
            are encoded on every asset and readable by any third party.
          </p>
          <div className="space-y-2">
            {CORE_TRAITS.map(({ trait, desc }) => (
              <div key={trait} className="surface px-4 py-3 flex items-start gap-3">
                <span className="font-mono text-xs bg-muted text-foreground px-2 py-1 rounded-md shrink-0 mt-0.5">{trait}</span>
                <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="License Presets">
          <div className="space-y-2">
            <LicenseRow name="Creative Commons Attribution-ShareAlike (CC BY-SA)" description="The default. Free to use and adapt with credit. Derivatives must carry the same license. The most creator-protective open license." />
            <LicenseRow name="Creative Commons Attribution (CC BY)" description="Free to use and adapt with credit. Derivatives can use any license." />
            <LicenseRow name="Creative Commons Zero, Public Domain (CC0)" description="Public Domain dedication. Creator waives all rights. Anyone can use for any purpose, without attribution." />
            <LicenseRow name="All Rights Reserved" description="Full copyright retained by the creator. No use permitted beyond viewing." />
            <LicenseRow name="Custom License" description="Creator-defined terms specified as freeform text alongside the structured attributes." />
          </div>
        </Section>

        <Section title="Immutable at Mint">
          <div className="surface p-5 space-y-2">
            <p className="font-bold text-foreground">Terms cannot be edited after minting.</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Once a token is minted, its license terms are fixed. The metadata lives on IPFS
              or Arweave, content-addressed and immutable. If a creator wants to offer different
              terms, they mint a new token. There is no edit path.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Collectors know exactly what they purchased, since the terms stay fixed
              after the fact for the creator, for Medialane, and for anyone else.
            </p>
          </div>
        </Section>

        <Section title="When Contracts Do Enforce">
          <p>
            Soft enforcement is the default. But services can opt into stronger mechanisms
            where it makes sense:
          </p>
          <div className="space-y-2">
            {[
              { name: "ERC-2981 royalty splits", desc: "Royalty percentages encoded in the contract. Marketplaces that implement ERC-2981 pay them automatically." },
              { name: "Escrow and time-lock", desc: "Certain services can hold funds in escrow pending license verification." },
              { name: "Revocation", desc: "Some service types support on-chain revocation for specific license categories." },
            ].map(({ name, desc }) => (
              <div key={name} className="surface px-4 py-3 space-y-1">
                <p className="text-base font-semibold text-foreground">{name}</p>
                <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-base">
            See{" "}
            <Link href="/learn/remix" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">NFT Remix</Link>
            {" "}for how remixing and on-chain attribution work.
          </p>
        </Section>

        <Section title="Requesting a License">
          <p>
            Licenses on Medialane are declarations: anyone can read them, and
            remixing is permissionless. When the creator&apos;s explicit agreement is wanted,
            to pay or credit them, secure a formal commercial license, or use a work the
            creator marked <span className="font-mono text-xs">no-derivatives</span>, a
            license can be <strong className="text-foreground">requested</strong> directly.
          </p>
          <div className="space-y-2">
            {[
              { name: "Propose terms + a fee", desc: "From an asset page, choose License. The proposed license (commercial use, derivatives, royalty) and the fee offered to the creator are set, plus an optional message." },
              { name: "The creator decides", desc: "The request goes to the creator. They can accept or decline; nothing is minted or charged unless they accept. It's a voluntary agreement, never enforced by the platform." },
              { name: "Licensed derivative is delivered", desc: "On acceptance, the licensed derivative is minted and listed for the requester to complete. Track requests under Portfolio → Licensing." },
            ].map(({ name, desc }) => (
              <div key={name} className="surface px-4 py-3 space-y-1">
                <p className="text-base font-semibold text-foreground">{name}</p>
                <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

      </div>
    </div>
  );
}
