import React, { useEffect, useState, useRef } from "react";

export const ScrollIndicator: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      const progress = Math.min(Math.max(window.scrollY / totalHeight, 0), 1);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const percentage = Math.min(Math.max(clickY / rect.height, 0), 1);
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo({
      top: percentage * totalHeight,
      behavior: "smooth",
    });
  };

  const ticksCount = 20;

  return (
    <div
      aria-label="Scroll Indicator"
      className="fixed right-4 sm:right-6 md:right-8 lg:right-10 top-1/2 -translate-y-1/2 z-40 select-none hidden sm:flex flex-col items-center"
    >
      <div
        ref={trackRef}
        onClick={handleTrackClick}
        className="relative w-5.5 h-64 md:h-72 rounded-full border border-white/20 [data-theme='light']_:border-black/20 bg-black/30 [data-theme='light']_:bg-white/40 backdrop-blur-xs cursor-pointer flex flex-col justify-between py-3 items-center group transition-colors shadow-sm"
        title="Scroll Position"
      >
        {/* Tick marks */}
        {Array.from({ length: ticksCount }).map((_, i) => (
          <div
            key={i}
            className={`h-[1px] transition-colors ${
              i % 4 === 0
                ? "w-3 bg-white/50 [data-theme='light']_:bg-black/50"
                : "w-1.5 bg-white/20 [data-theme='light']_:bg-black/20"
            }`}
          />
        ))}

        {/* Sliding thumb pill */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-4 h-6.5 rounded-full bg-white [data-theme='light']_:bg-[#0D1821] border border-black/30 shadow-md transition-all duration-75 pointer-events-none"
          style={{
            top: `calc(${scrollProgress * 84}% + 8px)`,
          }}
        />
      </div>
    </div>
  );
};
