import React, { useState, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ThemeProvider } from "./context/ThemeContext";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { MarqueeBanner } from "./components/MarqueeBanner";
import { AboutSection } from "./components/AboutSection";
import { TechStackSection } from "./components/TechStackSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { SpaceshipGameSection } from "./components/SpaceshipGameSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { SmoothCursor } from "@/components/ui/smooth-cursor";
import { MARQUEE_PHRASES } from "./data/marqueeData";

const PortfolioContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState("home");

  // Global smooth scroll integration via Lenis & GSAP ScrollTrigger
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);
    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
    };
  }, []);

  // Intersection observer for section tracking in single-page navigation
  useEffect(() => {
    const sections = ["home", "about", "skills", "experience", "projects", "game", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.2,
        rootMargin: "-10% 0px -40% 0px",
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Smooth scroll handler for all buttons and navigation links
  const handleNavigate = (targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] overflow-x-hidden transition-colors duration-200">
      {/* Interactive physics-based smooth spring cursor (keeps identical shape on button hover) */}
      <SmoothCursor />

      {/* Subtle square tile grid pattern covering every section edge-to-edge consistently */}
      <div className="site-tile-grid" aria-hidden="true" />

      {/* Top Edge-to-Edge Navigation */}
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Main Single-Page Portfolio Content */}
      <main className="relative z-10 w-full flex flex-col">
        {/* 1. Hero Section (Clean, Dominant, NO background text) */}
        <HeroSection onNavigate={handleNavigate} />

        {/* Marquee Stripe 1: Between Hero and About Me */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} speed={75} />

        {/* 2. About Me (clean typographic view, no white hands watermark) */}
        <AboutSection />

        {/* Marquee Stripe 2: Between About Me and Tech Stack */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} reverse speed={70} />

        {/* 3. Skills & Capabilities */}
        <TechStackSection />

        {/* Marquee Stripe 3: Between Tech Stack and Experience */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} speed={75} />

        {/* 4. Experience & Background */}
        <ExperienceSection />

        {/* Marquee Stripe 4: Between Experience and Projects */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} reverse speed={70} />

        {/* 5. Featured Projects */}
        <ProjectsSection />

        {/* Marquee Stripe 5: Between Projects and Spaceship Game */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} speed={75} className="hidden md:block" />

        {/* 6. Spaceship Arcade Terminal */}
        <SpaceshipGameSection />

        {/* Marquee Stripe 6: Between Spaceship Game and Contact */}
        <MarqueeBanner phrases={MARQUEE_PHRASES} reverse speed={68} />

        {/* 7. Contact */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioContent />
    </ThemeProvider>
  );
}
