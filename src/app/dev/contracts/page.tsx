import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Shield, Lock } from "lucide-react";
import { CONTRACTS_BY_CATEGORY, MEDIA_WALLET } from "@/lib/contracts";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/dev/contracts" },
  title: "Contracts",
  description: "Medialane smart contracts on Starknet Mainnet: immutable, permissionless, open source Cairo contracts with real deployed addresses.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Contracts | Medialane Documentation",
    description: "Medialane smart contracts on Starknet Mainnet: immutable, permissionless, open source Cairo contracts with real deployed addresses.",
    url: "https://docs.medialane.io/dev/contracts",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Contracts | Medialane Documentation",
    description: "Medialane smart contracts on Starknet Mainnet: immutable, permissionless, open source Cairo contracts with real deployed addresses.",
  },
};

export default function ContractsPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-3">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Contracts</h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          All Medialane contracts are Cairo smart contracts deployed on Starknet Mainnet.
          The current v3 contracts are fully immutable, deployed without admin keys, upgrade paths, or an emergency pause. The code enforces the rules.
        </p>
      </div>

      <div className="surface p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="h-4 w-4 text-primary" />
          <h3 className="font-display font-semibold text-base">Immutable &amp; Permissionless by Design</h3>
        </div>
        <p className="text-base text-muted-foreground leading-relaxed">
          The current contracts are fully immutable and are deployed without an admin account,{" "} <code className="font-mono bg-muted px-1 py-0.5 rounded">UpgradeableComponent</code>, owner role, or emergency pause. Evolution happens by redeploy, and the class hashes cannot be rotated. The collection factories shipped fresh v0.2.0 / v0.3.0
          deployments on 2026-05-22, and the redesigned marketplace venues
          (Medialane721 / Medialane1155) were redeployed as new immutable contracts on
          2026-05-31.
        </p>
        <div className="flex flex-wrap gap-2">
          {["Immutable", "Permissionless", "Atomic swaps", "ZK-proven execution"].map((t) => (
            <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-muted text-foreground border border-border">
              {t}
            </span>
          ))}
        </div>
      </div>

      {CONTRACTS_BY_CATEGORY.map(({ category, items }) => (
        <div key={category} className="space-y-3">
          <h3 className="font-display text-sm font-semibold text-muted-foreground">{category}</h3>
          <div className="space-y-2">
            {items.map(({ name, chain, address, desc }) => (
              <div key={name} className="surface p-5 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-base font-semibold text-foreground">{name}</p>
                  <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{chain}</span>
                </div>
                <a
                  href={`https://starkscan.co/contract/${address}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs break-all inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
                >
                  {address}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
                <p className="text-base text-muted-foreground mt-1 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="space-y-3">
        <h3 className="font-display text-sm font-semibold text-muted-foreground">Account</h3>
        <div className="surface p-5 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <p className="text-base font-semibold text-foreground">{MEDIA_WALLET.name}</p>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{MEDIA_WALLET.chain}</span>
            <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">Class hash</span>
          </div>
          <a
            href={`https://starkscan.co/class/${MEDIA_WALLET.classHash}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs break-all inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
          >
            {MEDIA_WALLET.classHash}
            <ExternalLink className="h-3 w-3 shrink-0" />
          </a>
          <p className="text-base text-muted-foreground mt-1 leading-relaxed">
            Self-custody account contract, forked from Argent&apos;s audited v0.5.0 account. There is no
            single contract address: each wallet is its own contract, deployed from this class, with an
            address derived from the class hash and the owner&apos;s public key. Unlike the contracts
            above, an account can be upgraded, only by a transaction from the account itself. See{" "}
            <Link href="/learn/media-wallet" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Media Wallet</Link>
            {" "}or the{" "}
            <a href={MEDIA_WALLET.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">source code</a>.
          </p>
        </div>
      </div>

      <div className="surface p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <h3 className="font-display font-semibold text-base">Standards &amp; Compatibility</h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            "ERC-721",
            "ERC-1155",
            "SRC-5 (Introspection)",
            "SRC-6 (Account Standard)",
            "SNIP-2 (Events)",
            "SNIP-9 (Session Keys)",
            "SNIP-12 (Typed Data Signing)",
          ].map((s) => (
            <span key={s} className="text-xs px-2.5 py-1 rounded-full bg-muted text-foreground border border-border font-mono">
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <a
          href="https://starkscan.co"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
        >
          Starkscan Explorer <ExternalLink className="h-3.5 w-3.5" />
        </a>
        <a
          href="https://github.com/medialane-io"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
        >
          GitHub Organisation <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

    </div>
  );
}
