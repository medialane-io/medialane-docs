import type { Metadata } from "next";
import { Globe, Layers, Shield, Clock } from "lucide-react";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/blockchain" },
  title: "Blockchain | Learn",
  description: "Understand how blockchain technology works and why it matters for intellectual property and digital ownership.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Blockchain | Medialane Learn",
    description: "Understand how blockchain technology works and why it matters for intellectual property and digital ownership.",
    url: "https://docs.medialane.io/learn/blockchain",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Blockchain | Medialane Learn",
    description: "Understand how blockchain technology works and why it matters for intellectual property and digital ownership.",
  },
};

export default function BlockchainPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">What is Blockchain?</h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          A blockchain is a distributed, append-only ledger: a database that is maintained by thousands
          of computers simultaneously, where records can be added but never erased or silently altered.
          This simple property has profound implications for ownership, trust, and intellectual property.
        </p>
      </div>

      <div className="space-y-4">
        <h3 className="font-display text-lg font-semibold">Core Properties</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { icon: Layers, title: "Immutability", desc: "Once a record is added to a blockchain, it stays. Every transaction, ownership transfer, and license grant is permanent and auditable." },
            { icon: Globe, title: "Decentralization", desc: "Thousands of independent nodes validate and store the data, so no single party controls the blockchain." },
            { icon: Shield, title: "Trustlessness", desc: "Smart contracts execute exactly as written, and their code is public for anyone to verify." },
            { icon: Clock, title: "Transparency", desc: "All transactions are publicly visible. Anyone can verify who owns what, when a transfer happened, and what licenses are attached, without asking anyone for permission." },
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

      <div className="surface p-6 space-y-4">
        <h3 className="font-display font-semibold">How It Works</h3>
        <p className="text-base text-muted-foreground leading-relaxed">
          When an NFT is minted on Medialane, a record is written to the Starknet blockchain stating:
          &ldquo;This wallet address is the owner of this IP asset, registered at this timestamp, with these license terms.&rdquo;
          That record is cryptographically linked to every record before it, forming an unbroken chain of history.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          When the asset is later sold or licensed, another record is appended: &ldquo;The previous owner transferred
          ownership to this new wallet address.&rdquo; The full provenance history is always visible and cannot be falsified.
        </p>
      </div>

      <div className="surface p-6 space-y-3">
        <h3 className="font-display font-semibold">Medialane & Starknet</h3>
        <p className="text-base text-muted-foreground leading-relaxed">
          Medialane is built on <strong className="text-foreground">Starknet</strong>, an Ethereum Layer 2 network
          that uses zero-knowledge proofs to bundle thousands of transactions into a single cryptographic proof
          verified on Ethereum. That proof inherits Ethereum's settlement security while keeping per-transaction
          cost low, making gasless transactions feasible.
        </p>
      </div>

    </div>
  );
}
