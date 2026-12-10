import type { Metadata } from "next";
import { HomePage } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "https://docs.medialane.io" },
  title: "Medialane Documentation",
  description:
    "Documentation, guides, support, and institutional content for Medialane creator capital markets on Starknet.",
  openGraph: {
    title: "Medialane Documentation",
    description:
      "Everything needed to understand, build on, and use the Medialane platform.",
    type: "website",
    url: "https://docs.medialane.io",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medialane Documentation",
    description:
      "Documentation, guides, support, and institutional content for Medialane creator capital markets on Starknet.",
  },
};

export default function Page() {
  return <HomePage />;
}
