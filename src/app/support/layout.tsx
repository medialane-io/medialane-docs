import type { Metadata } from "next"

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/support" },
  title: "Support",
  description:
    "Get help with Medialane: frequently asked questions about wallets, passkeys, marketplace, minting, POP Protocol, and NFT Drop.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Support | Medialane",
    description:
      "Get help with Medialane: FAQs, wallet and passkey troubleshooting, marketplace help, and support tickets.",
    url: "https://docs.medialane.io/support",
  },
  twitter: {
    card: "summary_large_image",
    images: ["/opengraph-image.png"],
    title: "Support | Medialane",
    description:
      "Get help with Medialane: FAQs, wallet and passkey troubleshooting, marketplace help, and support tickets.",
  },
}

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
