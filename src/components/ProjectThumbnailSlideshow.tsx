"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

// Thumbnail Auto-Slide Component for Card Preview
export default function ProjectThumbnailSlideshow({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [hasSlid, setHasSlid] = useState(false);

  useEffect(() => {
    if (images.length <= 1) return;
    const interval = setInterval(() => {
      setHasSlid(true);
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="w-full sm:w-36 md:w-44 lg:w-48 aspect-[16/10] relative rounded-lg overflow-hidden border border-[#242424] bg-[#0a0a0a] shrink-0 shadow-md mt-2 sm:mt-0 group/thumb">
      <div key={currentIndex} className={`absolute inset-0 ${hasSlid ? "animate-fade-in" : ""}`}>
        <Image
          src={images[currentIndex]}
          alt={`${title} screenshot ${currentIndex + 1}`}
          fill
          sizes="(max-width: 640px) 90vw, 192px"
          className="object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Dots Indicator overlay on thumbnail */}
      {images.length > 1 && (
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 flex items-center gap-1 z-10 bg-black/60 backdrop-blur-xs px-1.5 py-0.5 rounded-full border border-white/10">
          {images.map((_, idx) => (
            <span
              key={idx}
              className={`h-1 rounded-full transition-all duration-300 ${
                idx === currentIndex ? "w-2.5 bg-[#568f5e]" : "w-1 bg-white/40"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
