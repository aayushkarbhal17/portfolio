import React, { useState } from "react";
import { Snowflake, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { NavMenuModal } from "./NavMenuModal";

interface NavbarProps {
  activeSection: string;
  onNavigate?: (target: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeSection, onNavigate }) => {
  const { theme, toggleTheme } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (target: string) => {
    if (onNavigate) {
      onNavigate(target);
    } else {
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="relative w-full px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 pt-5 sm:pt-8 pb-3 sm:pb-4 flex items-center justify-between z-30 select-none">
        {/* Left: Menu + Button */}
        <button
          onClick={() => setIsMenuOpen(true)}
          className="group flex items-center gap-2 text-lg sm:text-xl md:text-2xl font-bold tracking-wide text-[var(--heading-color)] hover:text-[var(--accent-color)] transition-colors focus:outline-none"
          aria-label="Open Navigation Menu"
        >
          <span>Menu</span>
          <span className="font-mono text-xl sm:text-2xl text-[var(--accent-color)] group-hover:rotate-45 transition-transform duration-200">
            +
          </span>
        </button>

        {/* Right: Theme Toggle */}
        <div className="flex items-center gap-3.5">
          {/* Theme Icon */}
          <div className="text-[var(--heading-color)] opacity-85" aria-hidden="true">
            {theme === "dark" ? (
              <Snowflake className="w-5 h-5 sm:w-6 sm:h-6 transition-transform hover:rotate-12" />
            ) : (
              <Sun className="w-5 h-5 sm:w-6 sm:h-6 transition-transform hover:rotate-45 text-[#0D1821]" />
            )}
          </div>

          {/* Toggle Switch */}
          <button
            onClick={toggleTheme}
            role="switch"
            aria-checked={theme === "dark"}
            aria-label="Toggle Dark and Light Mode"
            className="relative w-13 h-7 sm:w-14 sm:h-7.5 rounded-full bg-[var(--accent-color)] border-2 border-black p-0.5 focus:outline-none shadow-xs transition-colors"
          >
            <span
              className={`block w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full bg-white border border-black transition-transform duration-200 ease-out ${
                theme === "dark" ? "translate-x-6 sm:translate-x-6.5" : "translate-x-0"
              }`}
            />
          </button>
        </div>
      </header>

      {/* Nav Menu Modal */}
      <NavMenuModal
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavClick}
      />
    </>
  );
};
