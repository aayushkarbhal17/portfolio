import React from "react";
import { ArrowUp } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-8 sm:py-10 border-t-2 border-black/30 flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-6 text-xs sm:text-base text-center sm:text-left font-mono text-[var(--muted-color)] select-none">
      <div>
        <span className="font-bold text-[var(--heading-color)]">{PORTFOLIO_DATA.personal.name}</span>{" "}
        — Full Stack Developer Portfolio
      </div>

      <div className="flex items-center gap-6">
        <span>&copy; {new Date().getFullYear()} All Rights Reserved</span>
        <button
          onClick={scrollToTop}
          className="neo-btn p-2.5 bg-[var(--surface-color)] text-white hover:text-[var(--accent-color)] rounded-xs flex items-center justify-center transition-colors"
          title="Back to Top"
          aria-label="Back to Top"
        >
          <ArrowUp className="w-5 h-5 stroke-[2.5]" />
        </button>
      </div>
    </footer>
  );
};
