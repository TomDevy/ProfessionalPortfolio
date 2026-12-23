import React from "react";
import { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import "../styles/index.css";
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { Toaster } from "../components/ui/toaster";
import {
  ogImage,
  siteDescription,
  siteName,
  siteTitle,
  siteUrl,
  socialLinks,
} from "../data/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  applicationName: siteName,
  category: "technology",
  creator: siteName,
  publisher: siteName,
  keywords: [
    "Emmanuel Agboola",
    "Frontend Engineer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Tailwind CSS",
    "Web Developer",
    "Fullstack Engineer",
    "Frontend Portfolio",
    "Nigeria Frontend Engineer",
  ],
  authors: [{ name: siteName, url: siteUrl }],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName,
    title: siteTitle,
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [ogImage.url],
    creator: "@Tom_Agboola",
    site: "@Tom_Agboola",
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: ["/favicon.ico"],
  },
  other: {
    "profile:first_name": "Emmanuel",
    "profile:last_name": "Agboola",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: siteName,
  alternateName: ["Emmanuel A.", "TomDevy"],
  url: siteUrl,
  image: `${siteUrl}/apple-touch-icon.png`,
  jobTitle: "Frontend Engineer",
  description: siteDescription,
  email: "mailto:agboolaemmanuel524@gmail.com",
  telephone: "+2348106622256",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Akure",
    addressCountry: "NG",
  },
  knowsAbout: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Redux",
    "React Query",
    "Framer Motion",
    "PHP",
    "Node.js",
    "Supabase",
    "MySQL",
    "Stripe",
    "Paystack",
    "WordPress",
    "Web Performance",
    "E-commerce",
    "Content Management Systems",
    "AI-assisted development",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Federal University of Technology, Akure",
  },
  sameAs: [socialLinks.github, socialLinks.linkedin, socialLinks.x],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  url: siteUrl,
  description: siteDescription,
  inLanguage: "en",
  author: {
    "@id": `${siteUrl}/#person`,
  },
  publisher: {
    "@id": `${siteUrl}/#person`,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([personSchema, websiteSchema]),
          }}
        />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
