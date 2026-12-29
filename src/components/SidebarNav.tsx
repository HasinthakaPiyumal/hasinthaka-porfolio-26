"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { id: "home", label: "Home", num: "01" },
  { id: "experience", label: "Experience", num: "02" },
  { id: "work", label: "Work", num: "03" },
  { id: "journal", label: "Journal", num: "04" },
  { id: "awards", label: "Awards", num: "05" },
  { id: "about", label: "About", num: "06" },
  { id: "contact", label: "Contact", num: "07" },
];

const roles = ["software_engineer", "ml_engineer", "researcher"];

function TypewriterRole() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = roles[roleIndex];

    // Pause at full word before deleting
    if (!isDeleting && subIndex === currentRole.length) {
      const timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
      return () => clearTimeout(timeout);
    }

    // Switch to next word when deleted completely
    if (isDeleting && subIndex === 0) {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
      return;
    }

    // Type or delete characters
    const speed = isDeleting ? 40 : 80;
    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
    }, speed);

    return () => clearTimeout(timeout);
  }, [subIndex, isDeleting, roleIndex]);

  const currentText = roles[roleIndex].substring(0, subIndex);

  return (
    <div className="flex items-center gap-1 min-h-[20px]">
      <span className="text-[#568f5e] font-semibold">&gt; {currentText}</span>
      <span className="inline-block w-2 h-4 bg-[#568f5e] animate-pulse" />
    </div>
  );
}

function useActiveSection() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;

      // Top of page / Hero section check -> highlight home section
      if (window.scrollY < 150) {
        setActiveSection("home");
        return;
      }

      // Bottom of page check -> highlight contact section
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50) {
        setActiveSection("contact");
        return;
      }

      for (let i = navItems.length - 1; i >= 0; i--) {
        const section = document.getElementById(navItems[i].id);
        if (section && section.getBoundingClientRect().top <= 250) {
          setActiveSection(navItems[i].id);
          break;
        }
      }
    };

    const handleScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return activeSection;
}

export default function SidebarNav() {
  const activeSection = useActiveSection();
  const activeIndex = navItems.findIndex((item) => item.id === activeSection);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Mobile Top Sticky Bar */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#0d0d0d]/95 backdrop-blur-md border-b border-[#222222] px-5 py-3.5 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("home")}
          aria-label="Hasinthaka Piyumal, back to top"
          className="flex items-center gap-2.5 hover:opacity-90 transition-opacity cursor-pointer"
        >
          {/* <div className="relative w-8 h-8 rounded-lg  border border-[#222222] p-1 flex items-center justify-center shadow-md"> */}
          <div
            className="h-[38px] w-[38px] bg-[#568f5e] mask-contain mask-center mask-no-repeat drop-shadow-[0_0_8px_rgba(124,58,237,0.25)]"
            style={{
              maskImage: "url('/logo-n.webp')",
              WebkitMaskImage: "url('/logo-n.webp')",
            }}
          />
          {/* </div> */}
        </button>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="text-gray-300 hover:text-white p-1 focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-[#0d0d0d]/98 pt-24 px-8 flex flex-col justify-between pb-12">
          <nav className="flex flex-col gap-6">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative flex items-center gap-5 text-xl font-mono text-left transition-colors duration-200 ${isActive ? "text-[#568f5e] font-semibold" : "text-gray-400 hover:text-white"
                    }`}
                >
                  <span className="text-xs font-mono text-gray-400">{item.num}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-[#568f5e] ml-auto shadow-[0_0_8px_#568f5e]" />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[#222222] pt-6 flex flex-col gap-4 text-xs font-mono text-gray-400">
            <div className="bg-[#141414] border border-[#222222] p-4 rounded text-xs font-mono leading-relaxed">
              <div className="text-gray-400 mb-1">hasinthaka@dev:~</div>
              <div className="text-gray-400 mb-0.5">$ whoami</div>
              <TypewriterRole />
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sticky Sidebar */}
      <aside className="hidden md:flex fixed top-0 left-0 bottom-0 w-60 lg:w-64 bg-[#0a0a0a] border-r border-[#1a1a1a] flex-col justify-between p-7 lg:p-8 z-40">
        <div>
          {/* Logo */}
          <div className="mb-12">
            <button
              onClick={() => scrollToSection("home")}
          aria-label="Hasinthaka Piyumal, back to top"
              className="flex items-center gap-3 hover:opacity-90 transition-opacity group cursor-pointer"
            >
              {/* <div className="relative w-12 h-12 rounded-xl bg-[#9c9595] border border-[#222222] p-1.5 flex items-center justify-center shadow-lg group-hover:border-[#568f5e]/40 transition-colors"> */}
              <div
                className="h-[38px] w-[38px] bg-[#568f5e] mask-contain mask-center mask-no-repeat drop-shadow-[0_0_8px_rgba(124,58,237,0.25)]"
                style={{
                  maskImage: "url('/logo-n.webp')",
                  WebkitMaskImage: "url('/logo-n.webp')",
                }}
              />
              {/* </div> */}
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-5 relative">
            {/* Active marker: slides one row (24px item + 20px gap) per section */}
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-6 pointer-events-none transition-transform duration-300 ease-out"
              style={{ transform: `translateY(${activeIndex * 44}px)` }}
            >
              <span className="absolute right-0 top-[9px] w-1.5 h-1.5 rounded-full bg-[#568f5e] shadow-[0_0_6px_#568f5e]" />
              {/* Razor-thin right edge active bar */}
              <span className="absolute -right-7 lg:-right-8 inset-y-0 w-[2px] bg-[#568f5e] shadow-[0_0_10px_#568f5e]" />
            </span>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`group relative flex items-center gap-4 text-sm font-mono text-left transition-all duration-200 h-6 ${isActive ? "text-[#568f5e] font-semibold" : "text-gray-400 hover:text-white"
                    }`}
                >
                  <span className={`text-xs ${isActive ? "text-gray-400 font-normal" : "text-gray-400"}`}>
                    {item.num}
                  </span>
                  <span className="tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer / Terminal Widget */}
        <div className="flex flex-col gap-5">
          {/* Mini Terminal Card */}
          <div className="bg-[#121212] border border-[#202020] p-4 rounded-md text-xs font-mono leading-relaxed text-gray-300">
            <div className="text-gray-400 mb-1">hasinthakapiyumal@dev:~</div>
            <div className="text-gray-400 mb-0.5">$ whoami</div>
            <TypewriterRole />
          </div>
        </div>
      </aside>
    </>
  );
}
