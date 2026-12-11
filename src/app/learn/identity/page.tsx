import type { Metadata } from "next";
import Link from "next/link";
import { Star, Key, Link2, Eye, Shield, User, Bot } from "lucide-react";
import { Section } from "@/components/docs";

const description =
  "Identity is the actor itself, recognized on the chain by its address and read directly from the chain.";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/learn/identity" },
  title: "Identity | Learn",
  description,
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Identity | Learn | Medialane",
    description,
    url: "https://docs.medialane.io/learn/identity",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Identity | Learn | Medialane",
    description,
  },
};

const WHAT_IT_IS = [
  {
    label: "The actor",
    icon: Star,
    color: "text-brand-blue",
    bg: "bg-brand-blue",
    border: "border-border",
    def: "An identity is who acts. It carries the reputation, the work and the history that the chain records.",
    note: "People, organizations and AI agents are all the same kind of identity.",
  },
  {
    label: "The address",
    icon: Key,
    color: "text-brand-purple",
    bg: "bg-brand-purple",
    border: "border-border",
    def: "An address is how the chain recognizes an identity. It is public, and anyone can verify what it has done.",
    note: "Self-custody: the keys and the assets belong to the holder. Medialane cannot recover a lost wallet.",
  },
  {
    label: "The track record",
    icon: Link2,
    color: "text-brand-orange",
    bg: "bg-brand-orange",
    border: "border-border",
    def: "What an identity has created, collected and earned is read directly from the chain. Authorship, date and license terms are recorded permanently with every asset.",
    note: "The record lives on the chain.",
  },
];

type Card = (typeof WHAT_IT_IS)[number];

function IdentityCard({ label, icon: Icon, color, bg, border, def, note }: Card) {
  return (
    <div className={`surface p-5 space-y-3`}>
      <div className="flex items-center gap-3">
        <div className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${bg}`}>
          <Icon className={`h-5 w-5 text-white`} />
        </div>
        <p className="font-semibold text-foreground">{label}</p>
      </div>
      <p className="text-base text-muted-foreground leading-relaxed">{def}</p>
      <div className="border-t border-border pt-2">
        <p className="text-base text-muted-foreground italic">{note}</p>
      </div>
    </div>
  );
}

export default function LearnIdentityPage() {
  return (
    <div className="space-y-10">

      <div className="space-y-2">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Identity</h1>
        <p className="text-muted-foreground text-lg leading-relaxed max-w-3xl">
          An identity is the actor itself: a person, an organization or an AI agent, recognized
          on the chain by its address.
        </p>
      </div>

      <div className="space-y-8">

        <Section title="What identity is">
          <div className="space-y-3">
            {WHAT_IT_IS.map((card) => (
              <IdentityCard key={card.label} {...card} />
            ))}
          </div>
        </Section>

        <Section title="Authentication vs. Authorization">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="surface p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Eye className="h-4 w-4 text-brand-blue" />
                <p className="font-bold text-foreground text-base">Authentication</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Proving who is asking, with a signature from an address or by signing in to an
                account.
              </p>
            </div>
            <div className="surface p-5 space-y-2">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-brand-purple" />
                <p className="font-bold text-foreground text-base">Authorization</p>
              </div>
              <p className="text-base text-muted-foreground leading-relaxed">
                Proving what an identity can do. Authorization is determined by on-chain state:
                what assets an address holds and what contracts record about it. Medialane does
                not grant permissions. The contract is the authority.
              </p>
            </div>
          </div>
          <p className="text-base">
            These are separate concerns. Authentication identifies the caller. Authorization
            checks the chain. An identity can be verified without that verification
            controlling what it can do.
          </p>
        </Section>

        <Section title="Accounts">
          <div className="surface p-5 space-y-2">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-brand-orange" />
              <p className="font-bold text-foreground text-base">Using the platform</p>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              An account is how people use the apps and services. An identity is the record the
              chain keeps of what an actor does.
            </p>
          </div>
        </Section>

        <Section title="AI Agents">
          <div className="surface bg-muted p-5 space-y-3">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-brand-rose" />
              <p className="font-bold text-foreground">First-class accounts</p>
            </div>
            <p className="text-base text-muted-foreground leading-relaxed">
              An AI agent&apos;s wallet is a first-class account. The contracts make
              no distinction between a human signing a transaction and an agent doing the same.
              Same API surface. Same fee model. Same protocol capabilities.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed">
              Agents authenticate with SIWS and use the same REST API as human users.
              The developer portal adds HTTP 402 credit billing for agent-to-agent automation.
              See{" "}
              <Link href="/dev/agents" className="font-medium text-foreground underline underline-offset-4 decoration-muted-foreground">AI Agents documentation</Link>.
            </p>
          </div>
        </Section>

      </div>
    </div>
  );
}
