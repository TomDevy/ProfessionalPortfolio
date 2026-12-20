import React from "react";
import { ReactNode } from "react";
import "../styles/index.css";
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import { Toaster } from "../components/ui/toaster";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";

export const metadata: Metadata = {
  title: {
    default: "Emmanuel Agboola — Frontend Engineer",
    template: "%s | Emmanuel Agboola",
  },
  description:
    "Frontend Engineer with 5+ years of experience building high-performance, scalable web applications across seven industries. React, Next.js, TypeScript, and fullstack delivery.",
  keywords: [
    "Emmanuel Agboola",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: "Emmanuel Agboola" }],
  openGraph: {
    title: "Emmanuel Agboola — Frontend Engineer",
    description:
      "5+ years of experience shipping high-performance web products across seven industries.",
    type: "website",
    siteName: "Emmanuel Agboola",
  },
  icons: {
    icon: ["/favicon.ico?v=4"],
    apple: ["/apple-touch-icon.png?v=4"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster />
      </body>
    </html>
  );
}
