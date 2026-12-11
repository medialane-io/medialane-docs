import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/protect-your-ip" },
  title: "Protecting IP | Learn",
  description: "Understand the Berne Convention, cryptographic IP protection, and how Medialane and the Mediolano protocol protect creators in 181 countries.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Protecting IP | Learn | Medialane",
    description: "Understand the Berne Convention, cryptographic IP protection, and how Medialane and the Mediolano protocol protect creators in 181 countries.",
    url: "https://docs.medialane.io/learn/protect-your-ip",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Protecting IP | Learn | Medialane",
    description: "Understand the Berne Convention, cryptographic IP protection, and how Medialane and the Mediolano protocol protect creators in 181 countries.",
  },
};

export default function LearnProtectIPPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Protecting Intellectual Property</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Creative work is automatically protected by international copyright law
          the moment it is created. What minting adds is a timestamped, immutable,
          publicly verifiable record of authorship.
        </p>
      </div>

      <div className="space-y-8">

        <Section title="The Berne Convention (1886)">
          <p>
            The Berne Convention for the Protection of Literary and Artistic Works is
            the foundational international copyright treaty, administered by WIPO and
            ratified by <strong className="text-foreground">181 signatory countries</strong>,
            including virtually every WTO member via the TRIPS agreement.
          </p>
          <p>
            Its three core principles:
          </p>
          <div className="space-y-2">
            {[
              {
                name: "Automatic Protection",
                desc: "Copyright is granted the moment a work is fixed in a tangible medium, without registration, formality, or fee.",
              },
              {
                name: "National Treatment",
                desc: "Works from one member state must receive the same protection in all other member states as that country gives to its own creators.",
              },
              {
                name: "Independence of Protection",
                desc: "Rights are independent of protection in the country of origin. A work is protected even if it has no formal registration anywhere.",
              },
            ].map(({ name, desc }) => (
              <div key={name} className="surface px-4 py-3 space-y-1">
                <p className="text-base font-semibold text-foreground">{name}</p>
                <p className="text-base text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <p>
            <strong className="text-foreground">Minimum standards</strong> under Berne:
            protection of literary, artistic, and scientific works; exclusive rights of
            reproduction and adaptation; moral rights (authorship and integrity); and a
            duration of at least the author's life plus 50 years (most countries extend
            this to 70 years).
          </p>
        </Section>

        <Section title="What Copyright Protects">
          <p>Copyright covers original creative works, including:</p>
          <ul className="list-disc list-inside space-y-1 text-sm">
            <li>Music, sound recordings, and audio compositions</li>
            <li>Visual art, illustrations, photographs, and film</li>
            <li>Literary works: novels, scripts, articles, poetry</li>
            <li>Software and digital media</li>
            <li>AI-generated works where a human creator can be identified</li>
            <li>3D models, datasets, and digital-native formats</li>
          </ul>
          <p>
            Copyright protects only the specific expression fixed in a medium, not
            ideas, facts, styles, or methods.
          </p>
        </Section>

        <Section title="The Problem with Digital IP">
          <p>
            The internet made copying trivial. A creator publishes music or artwork
            and within hours it may appear on hundreds of platforms, unattributed and
            uncompensated, leaving the creator with little practical way to prove
            original authorship.
          </p>
          <p>
            Traditional copyright enforcement requires timestamps, witnesses, or formal
            registration, all expensive and inaccessible to most independent creators.
            And even with copyright established, licensing is fragmented: tracking who
            uses a work, in what context, and whether royalties are being paid
            requires lawyers and contracts built for large corporations.
          </p>
        </Section>

        <Section title="Cryptographic Protection via the Mediolano Protocol">
          <p>
            Medialane is built on the{" "}
            <strong className="text-foreground">Mediolano protocol</strong>, a
            permissionless, open-source IP protection infrastructure anchored to Starknet.
            When a work is minted:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>An <strong className="text-foreground">immutable timestamped record</strong> is created on Starknet: a public, verifiable proof of existence at a specific point in time.</li>
            <li>An <strong className="text-foreground">ERC-721 NFT</strong> is minted to the creator's wallet; the token acts as the cryptographic key to the IP. Only the holder of the private key can manage, license, or transfer rights.</li>
            <li>The <strong className="text-foreground">license terms</strong> are embedded in the token metadata and stored on IPFS: machine-readable and immutable, independent of the Medialane platform.</li>
            <li>A <strong className="text-foreground">content hash</strong> of the metadata is committed to the blockchain, linking the on-chain record to the off-chain content.</li>
          </ul>
          <p>
            This creates a timestamped, publicly verifiable record of authorship, requiring
            only standard Starknet gas, with no registration and no WIPO filing. It functions as
            tamper-proof evidence of when a work existed and who created it, distinct from
            formal copyright registration.
          </p>
        </Section>

        <Section title="Decentralized & Censorship-Resistant">
          <p>
            The IP record lives on Starknet and IPFS, independent of Medialane's servers.
            This means:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li><strong className="text-foreground">Vendor independence</strong>: proof of ownership exists independently of the Medialane platform.</li>
            <li><strong className="text-foreground">Censorship resistance</strong>: the on-chain record stands beyond any central server's reach to take down or alter.</li>
            <li><strong className="text-foreground">Perpetual access</strong>: IPFS ensures the metadata remains accessible for the lifetime of the network.</li>
            <li><strong className="text-foreground">Open source</strong>: the entire Mediolano protocol is publicly verifiable, with every line auditable.</li>
          </ul>
        </Section>

        <Section title="Community & DAO Protection">
          <p>
            Beyond cryptographic and legal protection, the Medialane community actively
            monitors for IP infringement. Through the DAO governance structure, community
            members can flag infringing content, propose delisting from the platform
            interface, and vote on enforcement actions.
          </p>
          <p>
            Note that on-chain records are immutable: delisting from the Medialane
            interface affects platform visibility but does not alter the underlying
            Starknet state. For DMCA takedown requests, contact{" "}
            <a href="mailto:dmca@medialane.io" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              dmca@medialane.io
            </a>.
          </p>
        </Section>

        <Section title="On-Chain Licensing">
          <p>
            Beyond proof of authorship, creators attach their own license terms to every
            work at mint time, defining in machine-readable form what others can and cannot
            do with the creation. The terms are embedded in the token metadata and travel
            with every transfer, publicly readable by any application or agent.
          </p>
          <p>
            See the{" "}
            <Link href="/learn/programmable-licensing" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">
              Programmable Licensing
            </Link>{" "}
            guide for full details on license types, royalties, AI training policy, and
            derivative rules.
          </p>
        </Section>

        <Section title="Important Disclaimer">
          <p>
            Medialane is not a law firm and does not provide legal advice. Minting a
            work on Medialane does not constitute formal copyright registration in any
            jurisdiction. For critical IP matters (commercial licensing disputes,
            enforcement actions, or jurisdictions with registration requirements),
            consult a qualified intellectual property attorney.
          </p>
        </Section>
      </div>
    </div>
  );
}
