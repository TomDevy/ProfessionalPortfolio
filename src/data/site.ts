export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://emmanuel-a-xi.vercel.app"
).replace(/\/$/, "");

export const siteName = "Emmanuel Agboola";

export const siteTitle = "Emmanuel Agboola — Frontend Engineer";

export const siteDescription =
  "Frontend Engineer with 5+ years of experience building high-performance, scalable web applications across seven industries. React, Next.js, TypeScript, and fullstack delivery.";

export const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Emmanuel Agboola — Frontend Engineer with 5+ years of experience across 7 industries",
};

export const socialLinks = {
  github: "https://github.com/TomDevy/",
  linkedin: "https://www.linkedin.com/in/emmanuel-agboola-tom",
  x: "https://x.com/Tom_Agboola",
};
