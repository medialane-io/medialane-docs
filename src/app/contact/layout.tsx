import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io/contact" },
  title: "Contact",
  description: "Get in touch with the Medialane team: support, partnerships, and press inquiries.",
  openGraph: {
    images: ["/opengraph-image.png"],
    title: "Contact Medialane",
    description: "Get in touch with the Medialane team: support, partnerships, and press inquiries.",
    url: "https://docs.medialane.io/contact",
  },
  twitter: {
    images: ["/opengraph-image.png"],
    card: "summary",
    title: "Contact Medialane",
    description: "Get in touch with the Medialane team.",
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
