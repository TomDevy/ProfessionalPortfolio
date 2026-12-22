import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { ogImage, siteUrl } from "../../data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Emmanuel Agboola — available for senior frontend roles, freelance builds, and long-term product partnerships.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/contact`,
    title: "Contact Emmanuel Agboola",
    description:
      "Available for senior frontend roles, freelance builds, and long-term product partnerships.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Emmanuel Agboola",
    description:
      "Available for senior frontend roles, freelance builds, and long-term product partnerships.",
    images: [ogImage.url],
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
