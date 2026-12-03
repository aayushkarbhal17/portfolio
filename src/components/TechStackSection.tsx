import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export const TechStackSection: React.FC = () => {
  const { techStack } = PORTFOLIO_DATA;

  return (
    <section
      id="skills"
      className="relative flex flex-col justify-center px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-14 sm:py-20 lg:py-24 select-none border-t border-black/20"
    >
      <div className="w-full max-w-[1700px]">
        {/* Section Heading */}
        <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 sm:mb-12">
          <span className="text-[var(--heading-color)]">Skills &amp;</span>{" "}
          <span className="text-[var(--accent-color)]">Capabilities</span>
        </h2>

        {/* Three-Column Refined Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {techStack.map((category, idx) => (
            <div
              key={category.title}
              className="p-5 sm:p-8 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl flex flex-col"
            >
              <div className="mb-3">
                <span className="font-mono text-xs sm:text-sm text-[var(--accent-color)] block mb-2.5 font-bold tracking-wider">
                  0{idx + 1} //
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-[var(--heading-color)] tracking-tight leading-snug">
                  {category.title}
                </h3>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap content-start gap-2 sm:gap-2.5 pt-4 sm:pt-5 border-t border-[var(--text-color)]/10">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md bg-[var(--bg-color)] text-[var(--muted-color)] border border-[var(--text-color)]/15 transition-colors duration-200 hover:bg-[var(--accent-color)] hover:text-[#0D1821] hover:border-[var(--accent-color)]"
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
