import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

interface NavMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const navItems = [
  { id: "home", label: "Home", num: "01" },
  { id: "about", label: "About", num: "02" },
  { id: "skills", label: "Skills", num: "03" },
  { id: "experience", label: "Experience", num: "04" },
  { id: "projects", label: "Projects", num: "05" },
  { id: "game", label: "Arcade Terminal", num: "06" },
  { id: "contact", label: "Contact", num: "07" },
];

export const NavMenuModal: React.FC<NavMenuModalProps> = ({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
}) => {
  const handleItemClick = (id: string) => {
    onClose();
    onNavigate(id);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#000000]/80 backdrop-blur-xs"
          />

          {/* Menu Drawer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl bg-[var(--surface-color)] border-2 border-black p-6 sm:p-8 rounded-xl shadow-2xl z-10 text-[var(--heading-color)]"
          >
            <div className="flex items-center justify-between pb-4 border-b-2 border-black/40 mb-6">
              <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent-color)] font-bold">
                Index Navigation
              </span>
              <button
                onClick={onClose}
                aria-label="Close Navigation"
                className="p-1.5 rounded hover:bg-black/20 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleItemClick(item.id)}
                    className={`group ${
                      item.id === "game" ? "hidden md:flex" : "flex"
                    } items-center justify-between text-left py-3.5 px-4 rounded-lg transition-all duration-150 ${
                      isActive
                        ? "bg-[var(--accent-color)] text-black font-bold"
                        : "hover:bg-black/20 text-[var(--text-color)] hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs opacity-60 font-semibold">{item.num}</span>
                      <span className="text-xl sm:text-2xl font-bold tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight
                      className={`w-5 h-5 transition-transform group-hover:translate-x-1 ${
                        isActive ? "text-black" : "opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </button>
                );
              })}
            </nav>

            <div className="mt-8 pt-4 border-t border-black/20 flex items-center justify-between text-xs font-mono text-[var(--muted-color)]">
              <span>{PORTFOLIO_DATA.personal.name} &copy; {new Date().getFullYear()}</span>
              <span>Full Stack Portfolio</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
