import React from "react";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { Reticle } from "./Reticle";

interface HeroSectionProps {
  onNavigate?: (sectionId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { greeting, name } = PORTFOLIO_DATA.personal;

  return (
    <section
      id="home"
      className="relative w-full min-h-[calc(100vh-80px)] flex flex-col justify-between select-none overflow-hidden"
    >
      {/* Main Hero Body - Elevated, Spacious & Edge-to-Edge */}
      <div className="w-full flex-1 flex flex-col justify-center translate-y-0 sm:-translate-y-10 md:-translate-y-12 px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 pt-6 sm:pt-4 pb-10 sm:pb-8">
        {/* Minimal System Availability Pill */}
        <div className="mb-4 sm:mb-5 flex items-center gap-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs border-2 border-black bg-[var(--surface-color)] text-[11px] sm:text-xs font-mono font-bold text-[var(--muted-color)] shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[var(--heading-color)]">OPEN TO COLLABS</span>


          </div>
        </div>

        {/* Intro Row with "Hi, I'm" and Reticle */}
        <div className="flex items-center gap-3 sm:gap-6 mb-2 sm:mb-3">
          <h2 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-[var(--heading-color)] tracking-tight">
            {greeting}
          </h2>
          <Reticle size={36} />
        </div>

        {/* Massive Dominant Heading - Fills the screen width naturally */}
        <h1 className="text-[2.65rem] min-[400px]:text-5xl sm:text-7xl md:text-8xl lg:text-[8.5vw] xl:text-[9.2vw] 2xl:text-[9.8vw] font-black uppercase tracking-tight text-[var(--heading-color)] leading-[0.9] sm:leading-[0.88] my-1 sm:my-2">
          {name}
        </h1>

        {/* Professional Description with exact highlighted keywords in orange */}
        <p className="mt-4 sm:mt-7 max-w-4xl text-base sm:text-xl md:text-2xl lg:text-[1.65rem] font-normal text-[var(--text-color)] leading-relaxed sm:leading-[1.45]">
          <span className="text-[var(--accent-color)] font-bold">Full Stack Developer</span> building{" "}
          <span className="text-[var(--accent-color)] font-bold">scalable web applications</span>, robust backend systems, and{" "}
          <span className="text-[var(--accent-color)] font-bold">AI-powered solutions</span>.
        </p>

        {/* Navigation Action Buttons */}
        <div className="mt-7 sm:mt-11 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 sm:gap-6">
          {/* Primary Action: See More About Me */}
          <button
            onClick={() => onNavigate?.("about")}
            className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-11 py-3.5 sm:py-4.5 bg-[var(--accent-color)] text-black font-extrabold text-base sm:text-xl rounded-xs"
          >
            <span>See More About Me</span>
            <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </button>

          {/* Button: View Projects */}
          <button
            onClick={() => onNavigate?.("projects")}
            className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-11 py-3.5 sm:py-4.5 bg-[var(--surface-color)] text-[var(--heading-color)] font-extrabold text-base sm:text-xl rounded-xs border-2 border-black"
          >
            <span>View Projects</span>
            <span className="font-mono text-base font-normal">→</span>
          </button>

          {/* Button: Contact */}
          <button
            onClick={() => onNavigate?.("contact")}
            className="neo-btn w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 sm:px-11 py-3.5 sm:py-4.5 bg-[var(--surface-muted-blue)] text-white font-extrabold text-base sm:text-xl rounded-xs"
          >
            <span>Contact</span>
            <span className="font-mono text-base font-normal">✉</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
