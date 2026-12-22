import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { ogImage, siteUrl } from "../../data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on frontend engineering, performance, craft, and building products that last.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/blog`,
    title: "Blog | Emmanuel Agboola",
    description:
      "Notes on frontend engineering, performance, craft, and building products that last.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog | Emmanuel Agboola",
    description:
      "Notes on frontend engineering, performance, craft, and building products that last.",
    images: [ogImage.url],
  },
};

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
