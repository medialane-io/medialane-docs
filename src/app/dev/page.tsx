import type { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { DOCS_NAV } from "@/lib/docs-nav"

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/dev" },
  title: "Developers",
  description:
    "Build on Medialane: the protocol, SDK, API, and contracts. Permissionless and verifiable, for people and AI agents alike.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Developers | Medialane Documentation",
    description:
      "Build on Medialane: the protocol, SDK, API, and contracts. Permissionless and verifiable, for people and AI agents alike.",
    url: "https://docs.medialane.io/dev",
  },
}

export default function DeveloperHubPage() {
  return (
    <div className="space-y-10">
      <div className="max-w-3xl space-y-4">
        <h1 className="font-display text-4xl font-semibold leading-[1.08] sm:text-5xl">Developers</h1>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl">
          Build on Medialane: the protocol, SDK, API, and contracts. For people and AI agents alike.
        </p>
        <p className="text-muted-foreground leading-relaxed">
          Medialane is an open protocol: a set of immutable contracts and the SDK and API that
          expose them. Anyone can build on it without asking, and everything the apps do is
          available to people and to autonomous agents on the same terms, including paying per call
          with x402 micropayments in USDC. The contract is the only
          authority; every claim here can be verified on-chain.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {DOCS_NAV.map(({ href, title, description, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="rounded-xl border border-border bg-muted p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-white">
                <Icon className="size-4" />
              </span>
              <span className="font-semibold text-foreground">{title}</span>
              <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
            </div>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">{description}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
