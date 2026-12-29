"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import type { AboutConfig } from "@/lib/data";

const ProfileLightbox = dynamic(() => import("./ProfileLightbox"), { ssr: false });

export default function ProfilePortrait({ about }: { about: AboutConfig }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setHasOpened(true);
          setIsOpen(true);
        }}
        className="w-14 h-14 sm:w-32 sm:h-32 shrink-0 relative rounded-xl overflow-hidden border border-[#262626] bg-[#161616] shadow-md cursor-pointer group/img"
        title="Click to view full screen"
      >
        <Image
          src={about.profileImage || "/images/about-portrait.jpg"}
          alt={about.fullName}
          fill
          sizes="(max-width: 640px) 56px, 128px"
          className="object-cover object-center grayscale group-hover/img:grayscale-0 group-hover/img:scale-105 transition-all duration-500"
        />
      </button>
      {hasOpened && <ProfileLightbox about={about} isOpen={isOpen} onClose={() => setIsOpen(false)} />}
    </>
  );
}
