import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { ogImage, siteUrl } from "../../data/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "13+ shipped projects across 7 industries — marketplaces, e-commerce, editorial photography, art galleries, real estate, education, and professional services.",
  alternates: {
    canonical: "/project",
  },
  openGraph: {
    type: "website",
    url: `${siteUrl}/project`,
    title: "Projects | Emmanuel Agboola",
    description:
      "13+ shipped projects across 7 industries, from BOD Studios and Studio89 to BlueFixx, Vesspor, and Dootling.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Projects | Emmanuel Agboola",
    description:
      "13+ shipped projects across 7 industries, from BOD Studios and Studio89 to BlueFixx, Vesspor, and Dootling.",
    images: [ogImage.url],
  },
};

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return children;
}
