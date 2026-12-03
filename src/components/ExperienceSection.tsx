import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const ExperienceSkillTags: React.FC<{ skills: string[]; className?: string }> = ({
  skills,
  className = "",
}) => {
  if (skills.length === 0) return null;

  return (
    <div className={`flex flex-wrap gap-2 sm:gap-2.5 ${className}`}>
      {skills.map((skill) => (
        <span
          key={skill}
          className="px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md bg-[var(--bg-color)] text-[var(--muted-color)] border border-[var(--text-color)]/15 transition-colors duration-200 hover:bg-[var(--accent-color)] hover:text-[#0D1821] hover:border-[var(--accent-color)]"
        >
          {skill}
        </span>
      ))}
    </div>
  );
};

export const ExperienceSection: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section
      id="experience"
      className="relative flex flex-col justify-center px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-14 sm:py-20 lg:py-24 select-none border-t border-black/20"
    >
      <div className="w-full max-w-[1700px]">
        {/* Section Heading */}
        <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 sm:mb-12">
          <span className="text-[var(--heading-color)]">Experience &amp;</span>{" "}
          <span className="text-[var(--accent-color)]">Background</span>
        </h2>

        {/* 3 Sections: 2 Cards Up + 1 Horizontal Row Below */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8">
          {experience.map((item, idx) => {
            if (item.layout === "horizontal") {
              return (
                <div
                  key={item.id}
                  className="md:col-span-2 p-5 sm:p-8 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 sm:gap-6"
                >
                  <div>
                    <span className="font-mono text-xs sm:text-sm text-[var(--accent-color)] block mb-2 font-bold tracking-wider">
                      0{idx + 1} // {item.period}
                    </span>
                    <h3 className="text-lg sm:text-2xl font-bold text-[var(--heading-color)] tracking-tight leading-snug">
                      {item.role}
                    </h3>
                    <p className="text-sm sm:text-lg font-medium text-[var(--muted-color)] mt-1">
                      {item.organization}
                    </p>
                  </div>

                  <ExperienceSkillTags skills={item.skills} className="lg:justify-end" />
                </div>
              );
            }

            return (
              <div
                key={item.id}
                className="p-5 sm:p-8 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl flex flex-col"
              >
                <div className="mb-3">
                  <div className="flex items-center justify-between gap-4 mb-2.5">
                    <span className="font-mono text-xs sm:text-sm text-[var(--accent-color)] font-bold tracking-wider">
                      0{idx + 1} //
                    </span>
                    <span className="font-mono text-xs sm:text-sm text-[var(--muted-color)] font-semibold">
                      {item.period}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[var(--heading-color)] tracking-tight leading-snug">
                    {item.role}
                  </h3>
                  <p className="text-sm sm:text-lg font-semibold text-[var(--muted-color)] mt-1">
                    {item.organization}
                  </p>
                </div>

                {/* Bullet Points */}
                <div className="pt-4 sm:pt-5 border-t border-[var(--text-color)]/10 flex-1 flex flex-col justify-between gap-5 sm:gap-6">
                  {item.highlights.length > 0 && (
                    <ul className="space-y-2.5 sm:space-y-3">
                      {item.highlights.map((point, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-[1.0625rem] text-[var(--text-color)] leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)] mt-2 sm:mt-2.5 shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <ExperienceSkillTags skills={item.skills} className="pt-2" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
