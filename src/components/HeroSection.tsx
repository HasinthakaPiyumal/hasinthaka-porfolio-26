import { getImageProps } from "next/image";
import { ArrowRight } from "lucide-react";
import type { HeroConfig } from "@/lib/data";

const DEFAULT_BACKGROUND = "/images/84c0cdca-1d5e-4613-b846-504afd8f5221.webp";

export default function HeroSection({ hero }: { hero: HeroConfig }) {
  // <picture> art direction: each device downloads only its own background
  const {
    props: { srcSet: desktopSrcSet, sizes: desktopSizes },
  } = getImageProps({
    src: hero.backgroundImage || DEFAULT_BACKGROUND,
    alt: "",
    width: 1626,
    height: 967,
    sizes: "(max-width: 1200px) 70vw, 60vw",
  });
  const { props: mobileImage } = getImageProps({
    src: "/images/hero-mobile-final.webp",
    alt: "Hasinthaka Workspace",
    width: 791,
    height: 1339,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section id="home" className="relative w-full h-screen min-h-[680px] overflow-hidden bg-[#e6e2d9]">
      {/* Background Photograph */}
      <div className="hero-backdrop fixed top-0 right-0 w-full md:w-[calc(100%-15rem)] lg:w-[calc(100%-16rem)] h-screen z-0 pointer-events-none">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes={desktopSizes} />
          {/* eslint-disable-next-line jsx-a11y/alt-text -- alt comes from getImageProps */}
          <img
            {...mobileImage}
            className="absolute inset-0 w-full h-full object-cover object-bottom sm:object-center md:object-right"
          />
        </picture>
        {/* Soft subtle gradient overlay on left for text readability */}
        <div className="absolute flex xl:hidden inset-0 bg-linear-to-b sm:bg-linear-to-r from-[#e6e2d9]/80 via-[#e6e2d9]/50 sm:via-[#e6e2d9]/50 to-transparent pointer-events-none" />
      </div>

      {/* Hero Content Overlay - Single Unified Tree */}
      <div className="relative z-10 h-full max-w-[1440px] mt-20 md:mt-0 mx-auto px-5 sm:px-12 md:px-16 lg:px-20 pb-16 md:pb-20 flex flex-col justify-between md:justify-center">
        <div className="max-w-[560px] pt-20 md:pt-0">
          
          {/* Eyebrow */}
          <div className="animate-rise text-xs sm:text-sm text-center sm:text-left font-mono tracking-[0.2em] text-[#444444] font-semibold uppercase mb-4 md:mb-5">
            {hero.eyebrow}
          </div>

          {/* Headline */}
          <h1 className="animate-rise font-bebas text-center sm:text-left text-4xl sm:text-5xl md:text-6xl lg:text-[78px] leading-[0.88] text-[#171717] tracking-tight uppercase mb-4 md:mb-5">
            {hero.headlineLine1}<br />
            {hero.headlineLine2}<br />
            <span className="text-[#4d7a54]">{hero.headlineAccent}</span>
          </h1>

          {/* Description */}
          <div className="animate-rise font-mono text-center sm:text-left text-md sm:text-sm text-[#333333] leading-relaxed max-w-[450px] mb-6 md:mb-8 space-y-1 font-medium">
            <p>{hero.description1}</p>
            {hero.description2 && <p className="text-[#555555]">{hero.description2}</p>}
          </div>

          {/* CTA Link */}
          <div>
            <a
              href="#work"
              className="group inline-flex items-center justify-center w-full sm:w-auto gap-2.5 text-xs sm:text-sm font-mono font-semibold text-[#171717] hover:text-[#4d7a54] uppercase tracking-widest transition-colors py-1">
              <span className="border-b border-[#171717] group-hover:border-[#568f5e] pb-0.5 transition-colors">
                {hero.ctaText}
              </span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-200 text-[#171717] group-hover:text-[#4d7a54]" />
            </a>
          </div>

        </div>

        {/* Status Pill Badge */}
        <div className="absolute bottom-24 right-8 md:absolute md:bottom-8 md:right-8 z-20 flex items-center gap-2.5 bg-[#121212]/90 backdrop-blur-md border border-[#2a2a2a] px-4 py-2 rounded-md shadow-2xl w-fit mb-4 md:mb-0">
          <span className="text-[11px] font-mono tracking-widest text-gray-300 font-semibold uppercase">
            {hero.statusBadgeText}
          </span>
          <span className="w-2 h-2 rounded-full bg-[#568f5e] animate-pulse" />
        </div>
      </div>
    </section>
  );
}
