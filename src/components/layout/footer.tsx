import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/project", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container px-6 mx-auto py-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-2 max-w-sm">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background text-sm font-bold">
                EA
              </span>
              <span className="font-bold tracking-tight">Emmanuel Agboola</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Frontend Engineer with 5+ years of experience building fast, scalable web
              products across seven industries.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="mailto:agboolaemmanuel524@gmail.com"
              aria-label="Email"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/TomDevy/"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="GitHub"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/emmanuel-agboola-tom"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="LinkedIn"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://x.com/Tom_Agboola"
              target="_blank"
              rel="noopener noreferrer me"
              aria-label="X (Twitter)"
              className="p-2 rounded-lg hover:bg-muted transition-colors"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" className="w-5 h-5" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container px-6 mx-auto py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Emmanuel Agboola. All rights reserved.</p>
          <p>Designed &amp; built with Next.js, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
