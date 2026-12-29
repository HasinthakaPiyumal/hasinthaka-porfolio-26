"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import ProjectThumbnailSlideshow from "./ProjectThumbnailSlideshow";
import type { Project } from "@/lib/data";

// Modals (and framer-motion with them) are fetched on first hover/open, not on page load
const loadArchiveModal = () => import("./ProjectArchiveModal");
const loadDetailsModal = () => import("./ProjectDetailsModal");
const ProjectArchiveModal = dynamic(() => import("./ProjectArchiveModal"), { ssr: false });
const ProjectDetailsModal = dynamic(() => import("./ProjectDetailsModal"), { ssr: false });

export default function SelectedWorkSection({ projects }: { projects: Project[] }) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isArchiveOpen, setIsArchiveOpen] = useState(false);
  const [hasOpenedDetails, setHasOpenedDetails] = useState(false);
  const [hasOpenedArchive, setHasOpenedArchive] = useState(false);

  const openProject = (project: Project) => {
    setHasOpenedDetails(true);
    setSelectedProject(project);
  };

  const featuredProjects = projects.filter((p) => p.featured);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 6);

  useEffect(() => {
    document.body.style.overflow = selectedProject || isArchiveOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject, isArchiveOpen]);

  return (
    <section id="work" className="py-10 md:py-24 border-t border-[#1e1e1e] relative">

      {/* Render Modals into Portal */}
      {hasOpenedDetails && createPortal(
        <ProjectDetailsModal project={selectedProject} onClose={() => setSelectedProject(null)} />,
        document.body
      )}
      {hasOpenedArchive && createPortal(
        <ProjectArchiveModal
          isOpen={isArchiveOpen}
          onClose={() => setIsArchiveOpen(false)}
          allProjects={projects}
          onSelectProject={openProject}
        />,
        document.body
      )}

      {/* Section Header */}
      <div className="flex items-center justify-between mb-4 sm:mb-8">
        <h2 className="text-xs sm:text-sm font-mono tracking-widest text-gray-400 uppercase flex items-center gap-2.5">
          <span className="text-[#568f5e] font-bold">03 /</span>
          <span className="text-white font-semibold">SELECTED WORK</span>
        </h2>

        <button
          onClick={() => {
            setHasOpenedArchive(true);
            setIsArchiveOpen(true);
          }}
          onPointerEnter={loadArchiveModal}
          className="group inline-flex items-center gap-2 text-xs font-mono text-gray-400 hover:text-[#568f5e] transition-colors py-1.5 cursor-pointer"
        >
          <span>SEE ALL PROJECTS ({projects.length})</span>
          <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Main Grid: Projects Container + Notebook */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 xl:gap-8 items-start relative">
        
        {/* Left Column: Featured Projects Container */}
        <SpotlightCard className="xl:col-span-7 bg-[#111111] border border-[#202020] rounded-xl overflow-hidden divide-y divide-[#202020] shadow-2xl">
          {displayProjects.map((project, idx) => {
            const projectImages = project.images && project.images.length > 0 ? project.images : ["/images/projects/zenlise.jpg"];
            const projectTags = project.tags || [];
            const displayNum = String(idx + 1).padStart(2, "0");

            return (
              <div
                key={project.title + idx}
                onClick={() => openProject({ ...project, num: displayNum, images: projectImages, tags: projectTags })}
                onPointerEnter={loadDetailsModal}
                className="group p-4 sm:p-5 hover:bg-[#151515] transition-colors duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4 cursor-pointer"
              >
                {/* Text Information Column */}
                <div className="flex items-start gap-3 flex-1 min-w-0 w-full">
                  {/* Number Anchor (Desktop only) */}
                  <div className="hidden sm:flex flex-col items-center shrink-0 pt-0.5 self-stretch">
                    <span className="text-xs font-mono font-bold text-[#568f5e]">
                      {displayNum}
                    </span>
                    <div className="w-[1px] flex-1 bg-[#242424] my-1.5 min-h-[32px] relative">
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3a3a3a] group-hover:bg-[#568f5e] transition-colors" />
                    </div>
                  </div>

                  {/* Main Content */}
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <h3 className="text-sm sm:text-base font-mono font-semibold text-white group-hover:text-[#568f5e] transition-colors tracking-tight flex items-center justify-between gap-2">
                      <div className="flex items-center min-w-0">
                        <span className="text-[#568f5e] font-bold mr-2 sm:hidden">{displayNum}</span>
                        <span className="truncate">{project.title}</span>
                      </div>
                      <ArrowUpRight size={16} className="text-gray-500 group-hover:text-[#568f5e] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </h3>

                    <p className="text-[11px] sm:text-xs font-mono text-gray-400 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {projectTags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] sm:text-[11px] font-mono text-gray-300 bg-[#181818] border border-[#262626] px-2 py-0.5 rounded transition-colors"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Automatic Thumbnail Slideshow */}
                <ProjectThumbnailSlideshow images={projectImages} title={project.title} />
              </div>
            );
          })}
        </SpotlightCard>

        {/* Right Column: Sticky "HOW I THINK" Paper Notebook Pad */}
        <div className="xl:col-span-5 xl:sticky xl:top-20 h-fit w-full flex items-center justify-center mt-6 xl:mt-0">
          <div className="relative w-full max-w-sm sm:max-w-md xl:max-w-md flex items-center justify-center">
            <Image
              src="/images/how-i-think-transparent.webp"
              alt="How I Think Diagram Transparent Paper Notepad"
              width={521}
              height={682}
              loading="lazy"
              sizes="(max-width: 640px) 90vw, 448px"
              className="w-full h-auto object-contain drop-shadow-[0_25px_60px_rgba(0,0,0,0.95)]"
            />
          </div>
        </div>

      </div>
    </section>
  );
}
