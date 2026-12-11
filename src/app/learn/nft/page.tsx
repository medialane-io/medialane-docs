import type { Metadata } from "next";
import { Section } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/nft" },
  title: "What is an NFT? | Learn",
  description: "Learn what NFTs are, how they work on blockchain, and why they are tools for creators protecting intellectual property.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "What is an NFT? | Learn | Medialane",
    description: "Learn what NFTs are, how they work on blockchain, and why they are tools for creators protecting intellectual property.",
    url: "https://docs.medialane.io/learn/nft",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "What is an NFT? | Learn | Medialane",
    description: "Learn what NFTs are, how they work on blockchain, and why they are tools for creators protecting intellectual property.",
  },
};

export default function LearnNFTPage() {
  return (
    <div className="space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">What is an NFT?</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          A non-fungible token (NFT) is a unique digital record stored on a blockchain.
          Unlike cryptocurrencies, where one coin is interchangeable with any other,
          each NFT is distinct and represents ownership of a specific digital or real-world asset.
        </p>
      </div>

      <div className="space-y-8">
        <Section title="How NFTs Work">
          <p>
            When a creator mints an NFT, a new entry is written to the blockchain containing
            a unique identifier, the owner&apos;s wallet address, and a link to the associated
            metadata, typically an image, video, audio file, or document stored on IPFS.
          </p>
          <p>
            Ownership is transferred by signing a blockchain transaction. The entire history
            of ownership, from the first mint to the most recent sale, is permanently recorded
            and publicly verifiable. No central authority controls this record.
          </p>
        </Section>

        <Section title="NFTs and Intellectual Property">
          <p>
            Traditionally, proving authorship required expensive legal processes:
            copyright registration, notarised documents, or contracts with distributors.
            NFTs provide a timestamped, immutable proof of creation that anyone can verify
            instantly, anywhere in the world.
          </p>
          <p>
            On Medialane, every NFT carries a programmable license embedded in its metadata.
            This license defines how the work can be used: whether it can be reproduced,
            remixed, used commercially, or trained on by AI systems. These terms are part of the
            token metadata and cannot be silently changed after minting.
          </p>
        </Section>

        <Section title="Non-Fungibility Explained">
          <p>
            &ldquo;Fungible&rdquo; means interchangeable. A dollar bill is fungible: it can be swapped
            for any other dollar bill and have the same value. Gold is fungible. Bitcoin is fungible.
          </p>
          <p>
            An NFT is <em>non</em>-fungible: each token has unique properties that make it
            distinct. Two NFTs from the same collection might look similar, but they have
            different token IDs, potentially different attributes, and separate ownership histories.
          </p>
        </Section>

        <Section title="NFTs on Starknet">
          <p>
            Medialane supports two NFT standards on Starknet, both anchored to Ethereum
            through Starknet&apos;s ZK-rollup architecture, meaning transactions are fast,
            cheap, and settled with Ethereum-level security.
          </p>
          <p>
            Every asset minted through Medialane is stored on IPFS for decentralised content
            availability, with the IPFS content identifier (CID) anchored to the NFT&apos;s
            onchain metadata. This ensures the artwork and license terms cannot be silently
            modified after minting.
          </p>
        </Section>

        <Section title="ERC-721 vs ERC-1155: Two Token Standards">
          <p>
            Not all NFTs are the same kind of token. Medialane supports two standards,
            each suited to different creative formats:
          </p>
          <div className="space-y-3">
            <div className="surface px-4 py-3 space-y-2">
              <p className="text-base font-semibold text-foreground">ERC-721: The unique original</p>
              <p className="text-base leading-relaxed">
                Think of it like a physical painting. There is only one original,
                and no copy will ever carry the same on-chain identity. Each ERC-721 token
                has exactly one owner at a time. Transferring it passes full, provable ownership
                of that specific piece. Ideal for 1-of-1 artworks, IP certificates, patents,
                and anything where uniqueness is the point.
              </p>
              <p className="text-base text-muted-foreground italic">
                Used by: Single NFTs, NFT Collections, POP Protocol credentials, NFT Drops.
              </p>
            </div>
            <div className="surface px-4 py-3 space-y-2">
              <p className="text-base font-semibold text-foreground">ERC-1155: The printing press</p>
              <p className="text-base leading-relaxed">
                Think of it like a printing press. 100 identical copies of a
                magazine can be printed, each reader holds an authentic copy, but they are not unique from
                one another. A single ERC-1155 contract can manage unlimited token types and
                quantities. Mint 50 copies of a music track, 200 editions of a poster, or
                1,000 membership passes, all in one transaction.
              </p>
              <p className="text-base text-muted-foreground italic">
                Used by: Limited Edition NFTs, for music, art series and other content released in multiple copies.
              </p>
            </div>
          </div>
          <p>
            The right choice depends on the creative intent. When scarcity and uniqueness define
            the value of a work, ERC-721 fits. For releasing editions, letting
            many people own the same authentic piece, an ERC-1155 Limited Edition NFT fits.
          </p>
        </Section>

        <Section title="Common Questions">
          <p>
            <strong className="text-foreground">Does owning an NFT mean I own the copyright?</strong><br />
            Not automatically. The NFT represents ownership of the token, not necessarily
            the underlying intellectual property. On Medialane, creators explicitly define
            what rights transfer with the token through the programmable license.
          </p>
          <p>
            <strong className="text-foreground">Can NFTs be copied?</strong><br />
            The image or file can be copied; the ownership record cannot. Anyone can
            screenshot the Mona Lisa, but the original hangs in the Louvre. The blockchain
            record of ownership is the authentic, provable original.
          </p>
          <p>
            <strong className="text-foreground">What happens if Medialane shuts down?</strong><br />
            NFTs are on the Starknet blockchain and stored on IPFS. They exist
            independently of Medialane. The owner controls them through a wallet and can
            transfer, sell, or display them through any compatible platform.
          </p>
        </Section>
      </div>
    </div>
  );
}
