import React from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export const ProjectsSection: React.FC = () => {
  const { projects, ongoingProjects } = PORTFOLIO_DATA;

  return (
    <section
      id="projects"
      className="relative flex flex-col justify-center px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-14 sm:py-20 lg:py-24 select-none border-t border-black/20"
    >
      <div className="w-full max-w-[1700px]">
        {/* Section Heading */}
        <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight mb-8 sm:mb-12">
          <span className="text-[var(--heading-color)]">Featured</span>{" "}
          <span className="text-[var(--accent-color)]">Projects</span>
        </h2>

        {/* Top 2 Featured Projects: Description Left + Video Right */}
        <div className="space-y-6 sm:space-y-8 lg:space-y-10">
          {projects.map((project, idx) => {
            const isPortrait = project.videoOrientation === "portrait";

            return (
              <article
                key={project.id}
                className="p-5 sm:p-8 lg:p-10 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center">
                  {/* Left Column: Title, Practical Implementation & Technologies */}
                  <div className={`${isPortrait ? "lg:col-span-8" : "lg:col-span-6"} flex flex-col`}>
                    <span className="font-mono text-xs sm:text-base text-[var(--accent-color)] font-bold block mb-1.5 sm:mb-2">
                      0{idx + 1} // {project.category}
                    </span>
                    <h3 className="text-2xl sm:text-4xl md:text-5xl font-black text-[var(--heading-color)] tracking-tight leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-lg font-medium text-[var(--muted-color)] mt-1">
                      {project.subtitle}
                    </p>

                    <div className="mt-4 sm:mt-5 pt-4 sm:pt-5 border-t border-[var(--text-color)]/10 space-y-4 sm:space-y-5">
                      {/* Practical Implementation */}
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-color)] font-bold mb-2 sm:mb-2.5">
                          Practical Implementation
                        </h4>
                        <ul className="space-y-2">
                          {project.implementation.map((point, pIdx) => (
                            <li
                              key={pIdx}
                              className="flex items-start gap-2.5 sm:gap-3 text-sm sm:text-lg text-[var(--text-color)] leading-relaxed"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-color)] mt-2 sm:mt-2.5 shrink-0" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Technologies & Their Use */}
                      <div>
                        <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-color)] font-bold mb-2 sm:mb-2.5">
                          Technologies &amp; Their Use
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.technologies.map((tech) => (
                            <div
                              key={tech.name}
                              className="px-3.5 py-2.5 rounded-lg bg-[var(--bg-color)] border border-[var(--text-color)]/12"
                            >
                              <span className="text-sm font-bold text-[var(--heading-color)] block">
                                {tech.name}
                              </span>
                              <span className="text-xs sm:text-sm text-[var(--muted-color)] leading-snug mt-0.5 block">
                                {tech.purpose}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Demo Video */}
                  <div
                    className={`${isPortrait ? "lg:col-span-4" : "lg:col-span-6"
                      } flex items-center justify-center`}
                  >
                    <div className="rounded-xl overflow-hidden border border-[var(--text-color)]/20 bg-[#0D1821] max-w-full">
                      <video
                        src={project.videoUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        controls
                        preload="metadata"
                        aria-label={`${project.title} demo video`}
                        className={`block ${isPortrait
                            ? "max-h-[340px] sm:max-h-[420px] w-auto max-w-full h-auto"
                            : "w-full h-auto max-h-[420px]"
                          }`}
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Horizontal Card: Ongoing Projects */}
        <div className="mt-6 sm:mt-8 lg:mt-10 p-5 sm:p-8 bg-[var(--surface-color)] border border-[var(--text-color)]/15 rounded-xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 sm:pb-5 border-b border-[var(--text-color)]/10">
            <div>
              <span className="font-mono text-xs sm:text-sm text-[var(--accent-color)] font-bold tracking-wider block mb-1">
                03 // Active Builds
              </span>
              <h3 className="text-xl sm:text-3xl font-black text-[var(--heading-color)] tracking-tight">
                Ongoing Projects
              </h3>
            </div>
            <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted-color)]">
              Currently in Development
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-4 sm:pt-5">
            {ongoingProjects.map((item) => (
              <div
                key={item.id}
                className="p-4 sm:p-6 rounded-lg bg-[var(--bg-color)] border border-[var(--text-color)]/12 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <h4 className="text-lg sm:text-2xl font-extrabold text-[var(--heading-color)] tracking-tight">
                      {item.title}
                    </h4>
                    <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-[var(--surface-color)] text-[var(--accent-color)] border border-[var(--text-color)]/15 shrink-0">
                      {item.status}
                    </span>
                  </div>
                  <p className="font-mono text-xs sm:text-sm text-[var(--accent-color)] font-semibold mb-2">
                    {item.focus}
                  </p>
                  <p className="text-sm sm:text-base text-[var(--text-color)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
