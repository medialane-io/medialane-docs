import type { Metadata } from "next";
import Link from "next/link";
import { Section, Code } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/marketplace" },
  title: "Marketplace | Learn",
  description: "How the Medialane marketplace works: venue-as-service, order lifecycle, atomic settlement, and fees at the platform layer.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Marketplace | Learn | Medialane",
    description: "How the Medialane marketplace works: venue-as-service, order lifecycle, atomic settlement, and fees at the platform layer.",
    url: "https://docs.medialane.io/learn/marketplace",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Marketplace | Learn | Medialane",
    description: "How the Medialane marketplace works: venue-as-service, order lifecycle, atomic settlement, and fees at the platform layer.",
  },
};

const CURRENCIES = [
  { symbol: "STRK", desc: "Starknet's native token" },
  { symbol: "ETH", desc: "Bridged Ethereum" },
  { symbol: "USDC", desc: "USD Coin (Circle)" },
  { symbol: "USDT", desc: "Tether USD" },
  { symbol: "WBTC", desc: "Wrapped Bitcoin" },
];

export default function LearnMarketplacePage() {
  return (
    <div className="space-y-10">

      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Marketplace</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          The Medialane Marketplace is a venue service: a set of immutable smart contracts
          where IP assets are listed, offered on, and traded, with no custody and no
          intermediary. Settlement is atomic: the NFT and the payment move in the same
          transaction, or both revert.
        </p>
      </div>

      <div className="space-y-8">

        <Section title="The Marketplace Venue">
          <div className="surface p-5 space-y-2">
            <p className="font-bold text-foreground">The marketplace contract never holds assets.</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              A listing is a signed order: a cryptographic intent that sits on-chain. The NFT
              stays in the seller&apos;s wallet until a buyer fills the order. At that moment, the NFT and
              the payment swap atomically in a single Starknet transaction. If anything fails,
              both revert.
            </p>
          </div>
          <p>
            Two service IDs serve the marketplace:{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">medialane-marketplace-erc721</code>{" "}
            for single-edition assets and{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">medialane-marketplace-erc1155</code>{" "}
            for multi-edition assets. See{" "}
            <Link href="/learn/services" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Services</Link>{" "}
            for the full registry.
          </p>
        </Section>

        <Section title="Order Lifecycle">
          <p>
            An order is a signed proposal: one offer item (what is given) and one
            consideration item (what is received). The{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">orderHash</code>{" "}
            is computed at creation and is the permanent on-chain identifier. Orders move
            through four states:
          </p>
          <Code>{`ACTIVE       — signed, visible on-chain, can be filled
FULFILLED    — NFT + payment swapped atomically
CANCELLED    — revoked by the offerer on-chain
EXPIRED      — past the order's expiry timestamp`}</Code>
          <p>
            Once FULFILLED or CANCELLED, the{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">orderHash</code>{" "}
            is permanently invalidated. A counter-offer is a new order with a{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">parentOrderHash</code>{" "}
            reference; both parties can cancel at any time before acceptance.
          </p>
        </Section>

        <Section title="Listings and Offers">
          <div className="space-y-2">
            <div className="surface px-4 py-3 space-y-1">
              <p className="text-base font-semibold text-foreground">Fixed-price listing</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Navigate to any asset page and click <strong>List for sale</strong>. Set a price
                in any supported currency. The listing is signed with SNIP-12 typed data and
                recorded on the marketplace contract. The asset stays in the seller&apos;s wallet.
              </p>
            </div>
            <div className="surface px-4 py-3 space-y-1">
              <p className="text-base font-semibold text-foreground">Offer (bid)</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Click <strong>Make offer</strong> on any asset, listed or not. The offer
                is a signed on-chain intent. No funds are locked until the creator accepts.
                Creators receive notifications in Portfolio → Offers received.
              </p>
            </div>
            <div className="surface px-4 py-3 space-y-1">
              <p className="text-base font-semibold text-foreground">Counter-offer</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                When an offer is received, the owner can counter with a different price. A
                counter-offer is a new order referencing the original. Both parties can
                cancel at any point before acceptance. Managed from Portfolio → Offers received.
              </p>
            </div>
            <div className="surface px-4 py-3 space-y-1">
              <p className="text-base font-semibold text-foreground">Partial fills (ERC-1155)</p>
              <p className="text-base text-muted-foreground leading-relaxed">
                Multi-edition assets support partial fills: buy any quantity up to the
                available supply. The order stays ACTIVE after a purchase so other
                collectors can buy the remaining editions. Total = price per unit × quantity.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Supported Currencies">
          <div className="space-y-2">
            {CURRENCIES.map(({ symbol, desc }) => (
              <div key={symbol} className="surface px-4 py-3 flex items-center gap-3">
                <span className="font-mono text-xs bg-muted text-foreground px-2 py-1 rounded-md shrink-0">{symbol}</span>
                <p className="text-base text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
          <p className="text-base">
            All prices are entered in human-readable units. The protocol handles
            precision conversion automatically.
          </p>
        </Section>

        <Section title="Buy With Any Token Held">
          <div className="surface p-5 space-y-2">
            <p className="font-bold text-foreground">Every price shows in USD, next to its listed currency.</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Knowing what STRK or ETH is worth is not needed to buy an asset —
              the USD value sits right alongside the price, at all times.
            </p>
          </div>
          <p>
            If an asset is listed in a currency the buyer doesn&apos;t hold enough of, it can
            still be bought with whatever else is in the wallet. Once an alternative
            currency is picked, the right amount is exchanged for the listing&apos;s currency
            automatically, in the same transaction as the purchase itself: one
            approval, one signature, no separate exchange step. If the trade can&apos;t
            go through, the whole transaction reverts — no one is ever left holding
            half a swap.
          </p>
        </Section>

        <Section title="Fees Are a Platform Layer">
          <p>
            The marketplace venue contracts are <strong className="text-foreground">zero-fee</strong>:
            they take no cut. The 1% fee on completed sales is applied at the{" "}
            <strong className="text-foreground">platform layer</strong> (at settlement), never inside
            the contract, and is routed to the creators fund. Because the fee lives at the
            platform layer, the DAO can evolve it without a contract migration, and anyone running
            their own client is never forced to pay it.
          </p>
          <p>
            Creator royalties are different: they follow the{" "}
            <strong className="text-foreground">EIP-2981</strong> standard and are paid{" "}
            <strong className="text-foreground">on-chain by the venue at settlement</strong>, capped
            by a limit the seller agrees to when signing the order.
          </p>
          <p className="text-base">
            On medialane.io, transactions are frictionless: wallet setup, listing, and offer
            creation are all gas-sponsored. On the wallet-sovereign Starknet app, users pay
            their own gas. See{" "}
            <Link href="/dev/fees" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Fees &amp; Revenue</Link>{" "}
            for the canonical breakdown.
          </p>
        </Section>

        <Section title="Cancelling Orders">
          <p>
            Listings and offers can be cancelled at any time from the asset page or
            from Portfolio → Listings / Offers sent. Cancellation is an on-chain
            transaction that permanently invalidates the{" "}
            <code className="font-mono text-xs bg-muted px-1.5 py-0.5 rounded">orderHash</code>.
            No funds or assets are lost, though a small gas fee applies.
          </p>
        </Section>

      </div>
    </div>
  );
}
