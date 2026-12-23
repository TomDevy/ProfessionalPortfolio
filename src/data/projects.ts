export const DOMAINS = [
  "Marketplace",
  "Creative & Studio",
  "E-commerce",
  "Real Estate",
  "Education",
  "Professional Services",
  "Brand & Portfolio",
] as const;

export type Domain = (typeof DOMAINS)[number];

export interface DomainMeta {
  label: Domain;
  blurb: string;
  icon: "store" | "camera" | "bag" | "building" | "graduation" | "briefcase" | "palette";
}

export const domainMeta: DomainMeta[] = [
  {
    label: "Marketplace",
    blurb: "Two-sided platforms connecting customers, pros, and sellers.",
    icon: "store",
  },
  {
    label: "Creative & Studio",
    blurb: "Portfolio, photography, and gallery experiences for artists and studios.",
    icon: "camera",
  },
  {
    label: "E-commerce",
    blurb: "Storefronts and digital product flows built to convert.",
    icon: "bag",
  },
  {
    label: "Real Estate",
    blurb: "Property investment platforms with confident, data-rich UI.",
    icon: "building",
  },
  {
    label: "Education",
    blurb: "Mentorship academies and learning experiences that engage.",
    icon: "graduation",
  },
  {
    label: "Professional Services",
    blurb: "Trust-building sites with booking, lead capture, and clear storytelling.",
    icon: "briefcase",
  },
  {
    label: "Brand & Portfolio",
    blurb: "Personal brands and agency sites designed to impress and convert.",
    icon: "palette",
  },
];

export interface Project {
  title: string;
  description: string;
  image: string;
  liveUrl: string;
  githubUrl?: string;
  category: Domain;
  tech: string[];
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: "BOD Studios — Editorial Photography Platform",
    description:
      "A full digital home for an Ontario editorial photography studio: portfolio, print shop, Stripe deposit bookings, private client galleries with secure access codes, and a custom CMS behind it all.",
    image: "/bodstudios.jpg",
    githubUrl: "",
    liveUrl: "https://bodstudios.net",
    category: "Creative & Studio",
    tech: ["Next.js", "TypeScript", "Stripe", "Custom CMS"],
    featured: true,
  },
  {
    title: "BlueFixx — Home Services Marketplace",
    description:
      "A three-sided marketplace connecting verified home-service professionals, customers, and the next generation of apprentices — with escrow-style payments, vetting flows, and role-based onboarding.",
    image: "/bluefixx.jpg",
    githubUrl: "",
    liveUrl: "https://bluefixxllp.com",
    category: "Marketplace",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Marketplace"],
    featured: true,
  },
  {
    title: "Studio89 — Contemporary Art Gallery & Archive",
    description:
      "An immersive online gallery for artist Peter Kiladejo: automatic artwork showcase, exhibitions, publications, acquisition enquiries, and a full custom CMS for effortless updates.",
    image: "/studio89.png",
    githubUrl: "",
    liveUrl: "https://studio89.art",
    category: "Creative & Studio",
    tech: ["Next.js", "TypeScript", "Custom CMS", "Framer Motion"],
    featured: true,
  },
  {
    title: "Vesspor — Real Estate Investment Platform",
    description:
      "Democratises real estate investment by letting users co-own properties and earn rental income — built end-to-end from property exploration and investment flow to authentication.",
    image: "/vesspor.jpg",
    githubUrl: "",
    liveUrl: "https://vesspor.com",
    category: "Real Estate",
    tech: ["Next.js", "Tailwind CSS", "Redux", "JWT"],
    featured: true,
  },
  {
    title: "Dootling — E-Commerce SaaS Platform",
    description:
      "A multi-tenant e-commerce SaaS platform with a multi-currency discount engine, payment-aware checkout and shipping, two-tier KYC, gifting flows, 15+ storefront themes, and a Stripe + Paystack extensions marketplace.",
    image: "/dootling.com.png",
    githubUrl: "",
    liveUrl: "https://dootling.com",
    category: "Marketplace",
    tech: ["Next.js", "React", "TypeScript", "Stripe", "Paystack"],
    featured: true,
  },
  {
    title: "OA Stores — E-commerce for Digital Arts & Materials",
    description:
      "An e-commerce storefront for digital art and creative materials, engineered with PHP and optimized for performance, retention, and smooth checkout.",
    image: "/oastores.jpg",
    githubUrl: "",
    liveUrl: "https://store.olamide.ng/",
    category: "E-commerce",
    tech: ["PHP", "JavaScript", "E-commerce"],
    featured: true,
  },
  {
    title: "Olamide — Personal Brand & Portfolio",
    description:
      "A sleek, professional portfolio website designed to showcase a personal brand identity and creative projects with confidence.",
    image: "/olamide.ng.png",
    githubUrl: "",
    liveUrl: "https://olamide.ng",
    category: "Brand & Portfolio",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Cutest Photography — Portfolio & Booking",
    description:
      "A high-end photography portfolio featuring seamless gallery transitions and a modern booking interface for a boutique studio.",
    image: "/cutestphotography.png",
    githubUrl: "",
    liveUrl: "https://cutestphotography.com",
    category: "Creative & Studio",
    tech: ["Next.js", "Framer Motion", "Tailwind CSS"],
  },
  {
    title: "OA Academy — Digital Art Academy",
    description:
      "A learning platform with class sessions, curriculum access, a private class system, an admin dashboard for content management, and secure student access.",
    image: "/OA Academy.jpeg",
    githubUrl: "",
    liveUrl: "https://academy.olamide.ng/",
    category: "Education",
    tech: ["Next.js", "PHP / MySQL", "Custom CMS"],
  },
  {
    title: "All In One Home Inspections — Booking Website",
    description:
      "A booking and scheduling platform for residential and commercial property inspections, with automated pricing based on property size and a seamless customer experience.",
    image: "/All in One Home Inspection.jpeg",
    githubUrl: "",
    liveUrl: "https://www.allinonehomeinspections.com/",
    category: "Professional Services",
    tech: ["Next.js", "REST APIs", "Responsive UI"],
  },
  {
    title: "Blaze Brand Limited — Migration Agency Website",
    description:
      "An informational website guiding individuals through migrating abroad, with clear service pathways and approachable lead capture.",
    image: "/blazebrandlimited.jpg",
    githubUrl: "",
    liveUrl: "https://blazebrandlimited.com",
    category: "Professional Services",
    tech: ["Next.js", "Tailwind CSS"],
  },
  {
    title: "Inkoret — Digital Prints E-commerce & Showcase",
    description:
      "A combined e-commerce storefront for purchasing digital prints and a portfolio showcase for a sterling digital artist.",
    image: "/inkoret.jpg",
    githubUrl: "",
    liveUrl: "https://inkoret.com",
    category: "E-commerce",
    tech: ["PHP", "JavaScript", "E-commerce"],
  },
  {
    title: "Feathers — Brand Agency Landing Page",
    description:
      "A performance-optimized landing page focused on high conversion rates and smooth interactions for a brand design agency.",
    image: "/feathers.png",
    githubUrl: "",
    liveUrl: "https://landingpage-7cks.vercel.app/",
    category: "Brand & Portfolio",
    tech: ["React", "Framer Motion", "Tailwind CSS"],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const projectCountByDomain = DOMAINS.reduce(
  (acc, domain) => {
    acc[domain] = projects.filter((project) => project.category === domain).length;
    return acc;
  },
  {} as Record<Domain, number>
);
