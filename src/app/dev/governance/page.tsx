import type { Metadata } from "next";
import Link from "next/link";
import { Section } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/dev/governance" },
  title: "Governance",
  description: "Medialane DAO: governance charter, membership, voting, treasury, and how decisions are made.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Governance | Docs | Medialane",
    description: "Medialane DAO: governance charter, membership, voting, treasury, and how decisions are made.",
    url: "https://docs.medialane.io/dev/governance",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Governance | Docs | Medialane",
    description: "Medialane DAO: governance charter, membership, voting, treasury, and how decisions are made.",
  },
};

export default function DocsGovernancePage() {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Governance & DAO</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          The platform is governed by the{" "}
          <strong className="text-foreground">Medialane DAO</strong>. This document describes
          the governance principles, membership structure, and how decisions are made.
        </p>
      </div>

      <div className="space-y-8">
        <Section title="The Mediolano Foundation">
          <p>
            Medialane is built on{" "}
            <strong className="text-foreground">Mediolano</strong>, a permissionless,
            open-source protocol for IP protection and licensing. Mediolano was designed
            as a <strong className="text-foreground">public good</strong>: zero fees,
            open source, and permissionless, so anyone can use or build on it without approval.
          </p>
          <p>
            Medialane extends this foundation by adding a full marketplace, creator
            launchpad, and financial tools, while remaining anchored to Mediolano's
            integrity infrastructure. The philosophical commitment to creator sovereignty,
            transparent governance, and open protocols carries through from Mediolano
            into every part of Medialane.
          </p>
        </Section>

        <Section title="Medialane DAO">
          <p>
            The <strong className="text-foreground">Medialane DAO</strong> is the governance
            organization for the platform. Creators, collectors, and developers collectively
            own and govern the platform through transparent on-chain processes. Each year, DAO
            members vote on how Medialane&apos;s revenue is used, sustaining operations and
            funding the platform&apos;s growth.
          </p>
        </Section>

        <Section title="Mission & Values">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { title: "Sovereignty", desc: "Users own their data, their IP, and their assets, with no platform extracting value without consent." },
              { title: "Transparency", desc: "All governance is open and verifiable. Smart contracts are the source of truth." },
              { title: "Innovation", desc: "Continuous protocol improvement, driven by the community." },
              { title: "Inclusivity", desc: "Anyone can participate: creators, collectors, developers, organizations, and AI agents." },
            ].map(({ title, desc }) => (
              <div key={title} className="surface p-4 space-y-1.5">
                <p className="text-base font-semibold text-foreground">{title}</p>
                <p className="text-base text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Governance Structure">
          <p>
            Governance decisions follow a structured proposal lifecycle:
          </p>
          <div className="space-y-2">
            {[
              ["Discussion", "Community forums and calls where ideas are surfaced and refined before formal submission."],
              ["Proposal", "Formal Snapshot proposal submission by Contributor-tier members holding at least 100 MDLN."],
              ["Voting", "Token-weighted Snapshot voting. One MDLN equals one vote."],
              ["Execution", "Approved proposals are executed through smart contracts, multisig, or working groups."],
            ].map(([step, desc], i) => (
              <div key={step} className="surface px-4 py-3 flex items-start gap-3">
                <span className="h-6 w-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="text-base font-semibold text-foreground">{step}</p>
                  <p className="text-base text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section title="Treasury">
          <p>
            The Medialane DAO treasury receives grants and ecosystem revenue. The 1% marketplace fee
            flows separately to the creators fund at the platform layer, with allocation governed by
            the DAO (see <Link href="/dev/fees" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Fees &amp; Revenue</Link>). Funds are
            allocated by community governance to:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>Protocol development and maintenance</li>
            <li>Creator grants and ecosystem initiatives</li>
            <li>Marketing and community growth</li>
            <li>Contributor compensation</li>
            <li>Open-source tooling and public goods</li>
          </ul>
          <p>
            For the canonical fee and revenue model, see{" "}
            <Link href="/dev/fees" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Fees &amp; Revenue</Link>.
          </p>
        </Section>

        <Section title="AI Agents as Participants">
          <p>
            Medialane and Mediolano are explicitly designed to support autonomous agents
            as first-class participants. AI entities with cryptographic identifiers and
            verifiable credentials can hold tokens, register IP, license content, and
            participate in governance, via delegated smart contracts or DAO-approved
            protocols.
          </p>
          <p>
            This is a deliberate philosophical commitment rooted in the Mediolano
            constitution: whether a contributor is a human creator, an organization, or an
            autonomous intelligence, contributions to the Integrity Web deserve
            recognition and protection.
          </p>
        </Section>

        <Section title="Public Goods Commitment">
          <p>
            The Mediolano protocol (the independent public goods protocol Medialane builds on) is{" "}
            <strong className="text-foreground">fully open source</strong> (MIT/GPL
            licensed) and operates as a digital public good. The entire codebase, from
            Cairo smart contracts to the indexer and frontend, is publicly verifiable.
          </p>
          <p>
            Surplus treasury funds, beyond what is required for protocol sustainability,
            may be used to fund public educational content, open-source tooling, community
            initiatives, and other public goods aligned with the DAO's values.
          </p>
        </Section>

        <Section title="Dispute Resolution">
          <p>
            Disputes involving platform conduct, IP infringement, or governance decisions
            can be raised through DAO governance. Community members can flag malicious actors,
            propose content delisting from the platform interface, and vote on enforcement actions.
          </p>
          <p>
            Note: on-chain records on Starknet are immutable and cannot be deleted by any
            party. Platform interface actions (such as delisting) affect visibility on
            Medialane.io but do not alter the underlying blockchain state.
          </p>
        </Section>

        <Section title="Get Involved">
          <p>
            Medialane DAO governance is live. Creators, developers, and
            community members are welcome to participate now:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-sm">
            <li>Follow <a href="https://x.com/medialane_io" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">@medialane_io</a> for governance announcements</li>
            <li>Reach out via <a href="mailto:dao@medialane.org" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">dao@medialane.org</a> to contribute or propose initiatives</li>
            <li>Join Telegram: <a href="https://t.me/IntegrityWeb" target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">@IntegrityWeb</a></li>
          </ul>
        </Section>
      </div>
    </div>
  );
}
