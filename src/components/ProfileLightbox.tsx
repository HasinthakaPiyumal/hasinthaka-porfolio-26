"use client";

import Image from "next/image";
import { Terminal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { AboutConfig } from "@/lib/data";

interface ProfileLightboxProps {
  about: AboutConfig;
  isOpen: boolean;
  onClose: () => void;
}

// Loaded on demand the first time the portrait is opened
export default function ProfileLightbox({ about, isOpen, onClose }: ProfileLightboxProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          {/* Top Bar: Close Button */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20">
            <button
              onClick={onClose}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#161616]/90 border border-[#2a2a2a] text-gray-300 hover:text-white hover:border-[#568f5e]/60 transition-all text-xs font-mono shadow-xl backdrop-blur-md"
              aria-label="Close full screen image"
            >
              <span>Close</span>
              <X size={15} />
            </button>
          </div>

          {/* Modal Card Content Container */}
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 10 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative max-w-2xl w-full rounded-2xl overflow-hidden border border-[#282828] shadow-[0_25px_60px_rgba(0,0,0,0.9)] bg-[#111111] flex flex-col cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image Frame */}
            <div className="relative w-full h-[50vh] sm:h-[62vh] bg-[#0a0a0a] overflow-hidden">
              <Image
                src={about.profileImage || "/images/about-portrait.jpg"}
                alt={about.fullName || "Hasinthaka Piyumal"}
                fill
                sizes="(max-width: 672px) 100vw, 672px"
                className="object-contain object-center"
              />
            </div>

            {/* Bottom Details Footer Bar */}
            <div className="p-4 sm:p-6 bg-[#141414] border-t border-[#222222] space-y-2">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#568f5e] opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#568f5e]"></span>
                  </span>
                  <h3 className="text-lg sm:text-xl font-mono font-bold text-white tracking-tight">
                    {about.fullName}
                  </h3>
                </div>

                <span className="text-[10px] sm:text-xs font-mono px-2.5 py-0.5 rounded bg-[#1c1c1c] border border-[#282828] text-[#568f5e] font-semibold">
                  Software Engineer
                </span>
              </div>

              <p className="text-xs sm:text-sm font-mono text-gray-300 flex items-center gap-2">
                <Terminal size={14} className="text-[#568f5e] shrink-0" />
                <span>{about.titleBadge}</span>
              </p>

              <p className="text-[11px] sm:text-xs font-mono text-gray-400 leading-relaxed pt-0.5">
                {about.subtitleBio}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
