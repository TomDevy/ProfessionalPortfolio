import React from "react";
import dynamic from "next/dynamic";
import Hero from "../components/sections/hero";

const Stats = dynamic(() => import("../components/sections/stats"), { ssr: true });
const FeaturedProjects = dynamic(() => import("../components/sections/featured-projects"), { ssr: true });
const Domains = dynamic(() => import("../components/sections/domains"), { ssr: true });
const Expertise = dynamic(() => import("../components/sections/expertise"), { ssr: true });
const CompanyLogos = dynamic(() => import("../components/sections/company-logos"), { ssr: true });
const Testimonials = dynamic(() => import("../components/sections/testimonials"), { ssr: true });
const CTA = dynamic(() => import("../components/sections/cta"), { ssr: true });

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedProjects />
      <Domains />
      <Expertise />
      <CompanyLogos />
      <Testimonials />
      <CTA />
    </>
  );
}
