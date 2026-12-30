import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Fingerprint, Gem, KeyRound, LayoutDashboard, LifeBuoy, Lock, Smartphone, UserCheck, Wallet, Zap } from "lucide-react";
import type { ElementType, ReactNode } from "react";
import { Section } from "@/components/docs";
import { MEDIA_WALLET } from "@/lib/contracts";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/media-wallet" },
  title: "Media Wallet | Learn",
  description: "Media Wallet: Medialane's self-custody wallet on Starknet. Passkey-based keys, no seed phrase, sponsored minting and trading, devices and recovery.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Media Wallet | Learn | Medialane",
    description: "Media Wallet: Medialane's self-custody wallet on Starknet. Passkey-based keys, no seed phrase, sponsored minting and trading, devices and recovery.",
    url: "https://docs.medialane.io/learn/media-wallet",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Media Wallet | Learn | Medialane",
    description: "Media Wallet: Medialane's self-custody wallet on Starknet. Passkey-based keys, no seed phrase, sponsored minting and trading, devices and recovery.",
  },
};

const FEATURES = [
  { label: "Self-custody", icon: KeyRound, def: "The key that controls the wallet is kept on the owner's device, sealed by a passkey." },
  { label: "Passkey approval", icon: Fingerprint, def: "A face, a fingerprint or the screen lock approves each action. There is no seed phrase." },
  { label: "Sponsored transactions", icon: Zap, def: "Medialane covers the network fees for minting and trading." },
  { label: "Digital assets", icon: Gem, def: "Art, music, tickets, memberships, certificates and coins are kept together." },
  { label: "Devices", icon: Smartphone, def: "Each device signs with its own key. If one is lost, the others keep access." },
  { label: "Recovery", icon: LifeBuoy, def: "A recovery key, or recovery by email when it is on, restores the wallet on a new device." },
];

const WALLET_ACTIONS = [
  { label: "Send", def: "Sends STRK, ETH, USDC or WBTC to another address. The estimated network fee is shown before the transfer is confirmed." },
  { label: "Receive", def: "Shows the account address and the ways to add funds." },
  { label: "Launch", def: "Opens the Creator Launchpad." },
  { label: "Activity", def: "Lists the account's transactions." },
];

const APPS = [
  { label: "medialane.io", icon: Smartphone, def: "The built-in wallet creates and manages accounts under this contract for anyone signing up there." },
  { label: "Medialane Portal", icon: LayoutDashboard, def: "The account behind the portal's services and API keys is a Media Wallet, with the same devices and recovery settings." },
  { label: "Media Wallet app", icon: Wallet, def: "The standalone app deploys and operates the same account contract. The account pays its own network fees." },
];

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

function IconCard({ icon: Icon, label, children }: { icon: ElementType; label: string; children: ReactNode }) {
  return (
    <div className="surface flex items-start gap-3 p-5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-blue">
        <Icon className="h-5 w-5 text-white" />
      </div>
      <div className="space-y-1">
        <p className="font-semibold text-foreground">{label}</p>
        <p className="text-base leading-relaxed text-muted-foreground">{children}</p>
      </div>
    </div>
  );
}

export default function LearnMediaWalletPage() {
  return (
    <div className="space-y-10">

      <div className="flex flex-col gap-6 rounded-3xl bg-brand-navy p-6 text-white sm:flex-row sm:items-center sm:p-8">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/media-wallet-icon.svg" alt="" width={128} height={128} className="h-28 w-28 shrink-0 sm:h-32 sm:w-32" />
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Media Wallet</h1>
          <p className="text-lg leading-relaxed text-white/80">
          Media Wallet is Medialane&apos;s self-custody account standard: an audited
          account contract deployed on Starknet mainnet, paired with a passkey-based
          key model. The owner key is created on the owner&apos;s own device and stays there.
        </p>
        </div>
      </div>

      <div className="space-y-8">

        <Section title="What It Does">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {FEATURES.map(({ label, icon, def }) => (
              <IconCard key={label} icon={icon} label={label}>{def}</IconCard>
            ))}
          </div>
        </Section>

        <Section title="Using the Wallet">
          <p>
            On medialane.io and the portal, the Media Wallet icon at the top right of every
            page opens the wallet once signed in. It shows the balance, the coins and the assets the account
            holds, with four actions:
          </p>
          <dl className="surface divide-y divide-border px-5">
            {WALLET_ACTIONS.map(({ label, def }) => (
              <div key={label} className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
                <dt className="font-semibold text-foreground">{label}</dt>
                <dd className="text-base leading-relaxed text-muted-foreground">{def}</dd>
              </div>
            ))}
          </dl>
          <p>
            A new account starts empty.{" "}
            <Link href="/learn/funding-your-account" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Funding an Account</Link>
            {" "}covers cards, exchanges and transfers from other networks. Settings → Wallet
            shows the full address, Settings → Devices the devices that can sign, and
            Settings → Recovery the ways back in.
          </p>
        </Section>

        <Section title="The Account Contract">
          <p>
            The Media Wallet contract is an audited fork of Argent&apos;s v0.5.0 account,
            live on Starknet mainnet. Every account it creates accepts one or more owner
            keys, a guardian for recovery, support for session keys, and
            SNIP-9 outside execution, the mechanism that lets a transaction be signed
            without the signer paying gas directly.
          </p>
          <dl className="surface divide-y divide-border px-5">
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-foreground">Class hash</dt>
              <dd>
                <a
                  href={`https://starkscan.co/class/${MEDIA_WALLET.classHash}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs break-all inline-flex items-center gap-1 font-medium text-foreground underline underline-offset-4 decoration-muted-foreground"
                >
                  {MEDIA_WALLET.classHash}
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-foreground">Address</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                Unique to each account. Every wallet is its own contract, deployed from this class,
                and its address is derived from the class hash and the owner&apos;s public key.
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[8rem_1fr]">
              <dt className="font-semibold text-foreground">Source</dt>
              <dd className="text-base leading-relaxed text-muted-foreground">
                <a href={MEDIA_WALLET.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">medialane-contracts</a>
                {" "}on GitHub, GPL-3.0. The other deployed contracts are listed under{" "}
                <Link href="/dev/contracts" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">Contracts</Link>.
              </dd>
            </div>
          </dl>
          <p>
            The class hash is pinned in{" "}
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
          <div className="grid gap-4">
            {APPS.map(({ label, icon, def }) => (
              <IconCard key={label} icon={icon} label={label}>{def}</IconCard>
            ))}
          </div>
          <p>
            Passkeys and keys are kept per app and browser. When an account signs in where its
            key is not present yet, that browser is approved from a device that already holds
            one, or the key is restored with a recovery key.
          </p>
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
