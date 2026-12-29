import { unstable_cache } from "next/cache";
import SidebarNav from "@/components/SidebarNav";
import HeroSection from "@/components/HeroSection";
import ExperienceSection from "@/components/ExperienceSection";
import SelectedWorkSection from "@/components/SelectedWorkSection";
import ApproachAndToolsSection from "@/components/ApproachAndToolsSection";
import JournalSection from "@/components/JournalSection";
import AwardsSection from "@/components/AwardsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import { defaultProjects } from "@/data/default-projects";
import { getPortfolioDataAsync } from "@/lib/data";

// The page is prerendered with its content, so visitors never wait on Redis.
// Saving in the admin panel revalidates "/" right away; the interval is a safety net.
const getCachedPortfolioData = unstable_cache(getPortfolioDataAsync, ["portfolio-data"], {
  revalidate: 600,
});

export default async function Home() {
  const data = await getCachedPortfolioData();
  const allProjects = data.projects?.length ? data.projects : defaultProjects;
  const projects = allProjects.filter((p) => p.status !== "Draft" && p.title?.trim());

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-[#f0f0f0]">
      {/* Permanent Solid Black Desktop Navigation Sidebar & Mobile Header */}
      <SidebarNav />

      {/* Main Content Area (Offset by desktop sidebar width) */}
      <main className="md:ml-60 lg:ml-64">
        {/* Light Warm Beige Hero Section */}
        <HeroSection hero={data.hero} />

        {/* Dark Charcoal Lower Sections - Solid Background */}
        <div className="relative z-10 bg-[#0f0f0f] px-5 sm:px-10 md:px-12 lg:px-16 max-w-[1440px] mx-auto">
          <ExperienceSection items={data.experiences ?? []} />
          <SelectedWorkSection projects={projects} />
          <ApproachAndToolsSection config={data.approachAndTools} />

          {/* Section 05: RESEARCH & PUBLICATIONS */}
          <div className="py-10 md:py-24 border-t border-[#1e1e1e]" id="journal">
            <JournalSection items={data.research ?? []} />
          </div>

          {/* Section 06: HONORS & AWARDS */}
          <AwardsSection items={data.awards ?? []} />

          {/* Section 07: ABOUT ME */}
          <div className="py-10 md:py-24 border-t border-[#1e1e1e]" id="about">
            <AboutSection about={data.about} />
          </div>

          <ContactSection contact={data.contact} />
        </div>
      </main>
    </div>
  );
}
