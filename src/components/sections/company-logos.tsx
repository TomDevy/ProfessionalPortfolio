"use client";
import React from "react";
import Image from "next/image";

const companyLogos = [
  { src: "/logos/OA.webp", name: "OA Comics" },
  { src: "/logos/BOD.png", name: "BOD Studios" },
  { src: "/logos/BlueFixx.svg", name: "BlueFixx" },
  { src: "/logos/Inkoret.png", name: "Inkoret" },
  { src: "/logos/BrandedHeart.png", name: "BrandedHeart" },
  { src: "/logos/BlazeBrand.png", name: "Blaze Brand" },
  { src: "/logos/Vesspor.svg", name: "Vesspor" },
  { src: "/logos/cutest.png", name: "Cutest Photography" },
  { src: "/logos/dootling.png", name: "Dootling" },
];

export default function CompanyLogos() {
  return (
    <div className="relative w-full bg-muted/30 py-14 overflow-hidden border-y border-border">
      <div className="container px-4 mx-auto">
        <h2 className="text-xl font-medium text-center text-muted-foreground mb-8 tracking-tight">
          Trusted by innovative brands worldwide
        </h2>
      </div>

      <div className="relative flex overflow-hidden w-full">
        {/* Gradient overlays for smooth fading */}
        <div className="absolute inset-y-0 left-0 w-20 z-10 bg-gradient-to-r from-background to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-20 z-10 bg-gradient-to-l from-background to-transparent pointer-events-none" />

        <div className="flex whitespace-nowrap min-w-max animate-marquee py-4 hover:[animation-play-state:paused]">
          {[...companyLogos, ...companyLogos].map((logo, index) => (
            <div
              key={index}
              className="flex items-center justify-center w-40 h-20 mx-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={140}
                height={70}
                className="object-contain max-h-12"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
