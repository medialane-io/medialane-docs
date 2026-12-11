import type { Metadata } from "next";
import Link from "next/link";
import { Fingerprint, KeyRound, Lock, Smartphone, UserCheck } from "lucide-react";
import { Section } from "@/components/docs";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/media-wallet" },
  title: "Media Wallet | Learn",
  description: "Media Wallet: Medialane's self-custody account contract on Starknet, passkey-based keys, no seed phrase, live on mainnet.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Media Wallet | Learn | Medialane",
    description: "Media Wallet: Medialane's self-custody account contract on Starknet, passkey-based keys, no seed phrase, live on mainnet.",
    url: "https://docs.medialane.io/learn/media-wallet",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Media Wallet | Learn | Medialane",
    description: "Media Wallet: Medialane's self-custody account contract on Starknet, passkey-based keys, no seed phrase, live on mainnet.",
  },
};

const KEY_STEPS = [
  {
    label: "Register a passkey",
    icon: Fingerprint,
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    border: "border-border",
    def: "Face ID, Touch ID, or Windows Hello registers a WebAuthn passkey bound to the app's origin, requesting the PRF (hmac-secret) extension.",
  },
  {
    label: "Generate and seal the key",
    icon: Lock,
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    border: "border-border",
    def: "A Stark-curve private key is generated on-device. The passkey's PRF secret derives an AES key via HKDF-SHA-256, which seals the private key with AES-GCM before it ever touches storage.",
  },
  {
    label: "Unseal only to sign",
    icon: KeyRound,
    color: "text-brand-orange",
    bg: "bg-brand-orange",
    border: "border-border",
    def: "Signing a transaction runs a fresh passkey assertion, decrypts the private key into memory for that single operation, then discards it. The key is never persisted unsealed and never transmitted.",
  },
];

export default function LearnMediaWalletPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Media Wallet</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          Media Wallet is Medialane&apos;s self-custody account standard: an audited
          account contract deployed on Starknet mainnet, paired with a passkey-based
          key model. The owner key is created on the owner&apos;s own device and stays there.
        </p>
      </div>

      <div className="space-y-8">

        <Section title="The Account Contract">
          <p>
            The Media Wallet contract is an audited fork of Argent&apos;s v0.5.0 account,
            live on Starknet mainnet. Every account it creates accepts one or more owner
            keys, a guardian for recovery, support for session keys, and
            SNIP-9 outside execution, the mechanism that lets a transaction be signed
            without the signer paying gas directly.
          </p>
          <p>
            The class and factory hashes are pinned in{" "}
            <code className="font-mono text-sm bg-muted px-1.5 py-0.5 rounded">@medialane/sdk</code>,
            not hardcoded per app, so every client that deploys a Media Wallet account
            derives the same address from the same owner key.
          </p>
        </Section>

        <Section title="How the Key Works">
          <div className="space-y-3">
            {KEY_STEPS.map(({ label, icon: Icon, color, bg, border, def }) => (
              <div key={label} className={`surface p-5 space-y-3`}>
                <div className="flex items-center gap-3">
                  <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
                    <Icon className={`h-5 w-5 text-white`} />
                  </div>
                  <p className="font-semibold text-foreground">{label}</p>
                </div>
                <p className="text-base text-muted-foreground leading-relaxed">{def}</p>
              </div>
            ))}
          </div>
          <p className="text-base">
            The account address is counterfactual: it can be computed, and funded,
            before the account is ever deployed on-chain. The first signed transaction
            deploys it.
          </p>
        </Section>

        <Section title="Recovery">
          <p>
            An account accepts several owner keys, one per device. A new phone or browser
            generates its own key and is added as an owner by a device that already holds
            one, so the key itself never moves between them. Either device signs on its
            own afterwards, and losing one leaves the account reachable from the other.
          </p>
          <p>
            New wallets start with a guardian: a backup key kept by the service and unique
            to that wallet, registered when the wallet is created. The guardian co-signs
            transactions alongside the owner key, which makes it an active safeguard
            against a stolen or phished device. Wallets created earlier can turn it on from
            Settings → Recovery.
          </p>
          <div className="surface bg-muted p-5 space-y-3">
            <div className="flex items-center gap-2">
              <UserCheck className="h-5 w-5 text-brand-orange" />
              <p className="font-bold text-foreground">If the device is lost</p>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              Signing in with the account email on a new browser starts a recovery with the
              guardian. It completes once the wallet&apos;s security delay (seven days by
              default) has passed, and it can be cancelled from Settings → Recovery while it
              waits. A recovery key saved from Settings → Recovery restores the wallet as
              well, and devices approved under Settings → Devices keep it reachable if one
              is lost.
            </p>
          </div>
        </Section>

        <Section title="Where It Is Used Today">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="surface bg-muted p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-brand-rose" />
                <p className="font-bold text-foreground">medialane.io</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                medialane.io&apos;s built-in wallet creates and manages accounts under this
                contract for anyone signing up there.
              </p>
            </div>
          </div>
        </Section>

        <Section title="Learn More">
          <p>
            See{" "}
            <Link href="/learn/identity" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Identity</Link>
            {" "}for how identity works, and{" "}
            <Link href="/dev/security" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Security</Link>
            {" "}for the platform&apos;s broader security model.
          </p>
        </Section>

      </div>
    </div>
  );
}
