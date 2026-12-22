import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { ogImage, siteUrl } from "../../data/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Five years turning complex products into interfaces people love to use. Frontend Engineer across marketplaces, e-commerce, real estate, education, and creative studios.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    type: "profile",
    url: `${siteUrl}/about`,
    title: "About Emmanuel Agboola",
    description:
      "Five years turning complex products into interfaces people love to use — 13+ shipped projects across 7 industries.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Emmanuel Agboola",
    description:
      "Five years turning complex products into interfaces people love to use — 13+ shipped projects across 7 industries.",
    images: [ogImage.url],
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
