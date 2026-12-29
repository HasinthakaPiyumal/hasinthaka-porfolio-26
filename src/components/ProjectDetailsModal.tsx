"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowUpRight, X, ChevronLeft, ChevronRight, ExternalLink, FileText } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import AISparkleIcon from "./icons/AISparkleIcon";
import type { Project } from "@/lib/data";

function GithubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
    </svg>
  );
}

// Modal Interactive Image Slideshow Component
function ModalSlideshow({ images, title }: { images: string[]; title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying || images.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3800);
    return () => clearInterval(timer);
  }, [isAutoPlaying, images.length]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div
      className="relative w-full h-full min-h-[300px] bg-[#080808] overflow-hidden group/modal-slide flex items-center justify-center"
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 p-4 sm:p-8 flex items-center justify-center"
        >
          <Image
            src={images[currentIndex]}
            alt={`${title} slide ${currentIndex + 1}`}
            fill
            sizes="(max-width: 1024px) 100vw, 70vw"
            className="object-contain object-center"
          />
        </motion.div>
      </AnimatePresence>

      {/* Slide Navigation Arrows */}
      {images.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 hover:border-[#568f5e] text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 z-10 cursor-pointer"
            aria-label="Previous image"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/70 border border-white/15 hover:border-[#568f5e] text-white flex items-center justify-center backdrop-blur-md transition-all hover:scale-110 z-10 cursor-pointer"
            aria-label="Next image"
          >
            <ChevronRight size={22} />
          </button>
        </>
      )}

      {/* Bottom Control Bar on Modal Slideshow */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/15 shadow-xl">
        {images.map((_, idx) => (
          <button
            key={idx}
            aria-label={`Show image ${idx + 1}`}
            onClick={(e) => {
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === currentIndex ? "w-6 bg-[#568f5e]" : "w-1.5 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
        <span className="text-[11px] font-mono text-gray-300 ml-1.5">
          {currentIndex + 1}/{images.length}
        </span>
      </div>
    </div>
  );
}

interface ProjectDetailsModalProps {
  project: Project | null;
  onClose: () => void;
}

// Loaded on demand the first time a project is opened
export default function ProjectDetailsModal({ project, onClose }: ProjectDetailsModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[10000] bg-black/95 backdrop-blur-2xl flex items-center justify-center cursor-zoom-out p-0"
        >
          <motion.div
            initial={{ scale: 0.98, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative w-full h-full bg-[#0d0d0d] flex flex-col lg:flex-row cursor-default overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left Side: Large Full-Height Image Slideshow */}
            <div className="w-full lg:w-[65%] xl:w-[70%] h-[45vh] lg:h-full relative bg-[#080808] border-b lg:border-b-0 lg:border-r border-[#1f1f1f] flex items-center justify-center overflow-hidden">
              <ModalSlideshow images={project.images} title={project.title} />
            </div>

            {/* Right Side: Project Information & Details Panel */}
            <div className="w-full lg:w-[35%] xl:w-[30%] h-[55vh] lg:h-full flex flex-col justify-between bg-[#111111] overflow-hidden">
              
              {/* Panel Top Header Bar */}
              <div className="p-4 sm:p-6 border-b border-[#202020] bg-[#141414] flex items-center justify-between gap-3 shrink-0">
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="text-xs font-mono font-bold text-[#568f5e] px-2.5 py-1 rounded bg-[#1c1c1c] border border-[#262626] shrink-0">
                    {project.num}
                  </span>
                  <h3 className="text-sm sm:text-base md:text-lg font-mono font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                </div>

                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-white p-2 rounded-full bg-[#1c1c1c] border border-[#282828] hover:border-[#568f5e]/60 transition-all shrink-0 cursor-pointer"
                  aria-label="Close details"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Panel Content (Scrollable) */}
              <div className="p-5 sm:p-8 flex-1 overflow-y-auto space-y-6 custom-scrollbar">
                {/* Overview */}
                <div className="space-y-3">
                  <h4 className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#568f5e]" />
                    Project Overview
                  </h4>
                  <p className="text-xs sm:text-sm font-mono text-gray-300 leading-relaxed font-normal">
                    {project.fullDescription}
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-3 pt-4 border-t border-[#202020]">
                  <h4 className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#568f5e]" />
                    Technologies & Tools
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-gray-200 bg-[#181818] border border-[#262626] px-3 py-1 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 3 Action Buttons (GitHub, View Demo, More Details) - Only rendered if link exists */}
                {(project.githubUrl || project.demoUrl || project.moreUrl) && (
                  <div className="space-y-3 pt-4 border-t border-[#202020]">
                    <h4 className="text-xs font-mono font-semibold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#568f5e]" />
                      Project Links & Actions
                    </h4>
                    <div className="flex flex-wrap gap-2.5">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 min-w-[110px] flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#161616] border border-[#262626] hover:border-[#568f5e] text-xs font-mono text-gray-200 hover:text-white transition-all group cursor-pointer shadow-md"
                        >
                          <GithubIcon className="w-3.5 h-3.5 text-gray-400 group-hover:text-[#568f5e]" />
                          <span>GitHub</span>
                          <ArrowUpRight size={13} className="text-gray-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      )}

                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 min-w-[110px] flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#568f5e]/20 border border-[#568f5e]/50 hover:bg-[#568f5e] text-xs font-mono text-[#568f5e] hover:text-white transition-all font-semibold group cursor-pointer shadow-md"
                        >
                          <ExternalLink size={13} />
                          <span>View Demo</span>
                          <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      )}

                      {project.moreUrl && (
                        <a
                          href={project.moreUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="flex-1 min-w-[110px] flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-[#1d1d1d] border border-[#2a2a2a] hover:border-[#568f5e] text-xs font-mono text-gray-300 hover:text-white transition-all group cursor-pointer shadow-md"
                        >
                          <FileText size={13} className="text-gray-400 group-hover:text-[#568f5e]" />
                          <span>More Details</span>
                          <ArrowUpRight size={13} className="text-gray-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Panel Bottom Footer Bar */}
              <div className="p-3.5 sm:p-5 border-t border-[#202020] bg-[#141414] flex items-center justify-between gap-3 shrink-0">
                <span className="hidden sm:flex items-center gap-2 text-[11px] font-mono text-gray-400">
                  <AISparkleIcon size={14} className="text-[#568f5e]" />
                  <span>Click images to toggle slideshow</span>
                </span>
                <span className="sm:hidden flex items-center gap-1.5 text-[10px] font-mono text-gray-400 min-w-0 truncate">
                  <AISparkleIcon size={12} className="text-[#568f5e] shrink-0" />
                  <span className="truncate">Tap image to toggle</span>
                </span>
                <button
                  onClick={onClose}
                  className="px-4 sm:px-5 py-2 bg-[#4d7a54] hover:bg-[#426a49] text-white font-mono text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Close Details
                </button>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
