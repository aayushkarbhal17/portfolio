import React from "react";

interface ReticleProps {
  className?: string;
  size?: number;
}

export const Reticle: React.FC<ReticleProps> = ({ className = "", size = 28 }) => {
  return (
    <div
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center rounded-full border border-white/40 dark:border-white/40 light:border-black/40 pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="w-1.5 h-1.5 rounded-full bg-white/70 dark:bg-white/70" />
    </div>
  );
};

