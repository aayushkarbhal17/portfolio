import React from "react";

interface MarqueeBannerProps {
  phrases: string[];
  reverse?: boolean;
  speed?: number; // duration in seconds
  className?: string;
}

export const MarqueeBanner: React.FC<MarqueeBannerProps> = ({
  phrases,
  reverse = false,
  speed = 70,
  className = "",
}) => {
  if (!phrases || phrases.length === 0) return null;

  // Ensure each block is sufficiently wide by repeating phrases
  const repeatMultiplier = Math.max(2, Math.ceil(12 / phrases.length));
  const trackItems = Array.from({ length: repeatMultiplier }, () => phrases).flat();

  const animationClass = reverse
    ? "animate-marquee-right"
    : "animate-marquee-right";

  const renderPhraseSequence = (keyPrefix: string) => (
    <div key={keyPrefix} className="flex shrink-0 items-center">
      {trackItems.map((phrase, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center">
          <span className="whitespace-nowrap font-display font-black uppercase tracking-tight text-lg sm:text-xl md:text-2xl lg:text-[1.75rem] text-[var(--heading-color)] leading-none">
            {phrase.toUpperCase()}
          </span>
          <span
            className="inline-block text-[var(--accent-color)] font-black text-xl sm:text-2xl md:text-3xl mx-4 sm:mx-6 md:mx-8 select-none"
            aria-hidden="true"
          >
            •
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`relative w-full overflow-hidden select-none border-y-2 border-black bg-[var(--surface-color)] py-3 sm:py-4 z-20 ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
      aria-label="Continuous text marquee"
    >
      {/* Continuous seamless looping track: Block B seamlessly follows Block A */}
      <div className={`flex w-max ${animationClass}`}>
        {renderPhraseSequence("block-a")}
        {renderPhraseSequence("block-b")}
      </div>
    </div>
  );
};

export default MarqueeBanner;
