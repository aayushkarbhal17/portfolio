'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function ParallaxComponent() {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggerElement = parallaxRef.current;

    if (triggerElement) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      // Layer depths for smooth parallax scrub across the transitional block
      const layers = [
        { layer: '1', yPercent: 40 },
        { layer: '2', yPercent: 20 },
        { layer: '3', yPercent: -15 },
      ];

      layers.forEach((layerObj) => {
        const targets = triggerElement.querySelectorAll(
          `[data-parallax-layer="${layerObj.layer}"]`
        );
        if (targets.length > 0) {
          tl.to(
            targets,
            {
              yPercent: layerObj.yPercent,
              ease: 'none',
            },
            0
          );
        }
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.vars.trigger === triggerElement) {
          st.kill();
        }
      });
      if (triggerElement) gsap.killTweensOf(triggerElement);
    };
  }, []);

  return (
    <div
      ref={parallaxRef}
      className="parallax relative w-full overflow-hidden select-none border-t-2 border-b-2 border-black bg-[var(--surface-color)]"
      aria-hidden="true"
    >
      {/* Transitional Block - Clean, Minimal Graphic Divider with Parallax Motion & NO TEXT */}
      <section className="parallax__content relative w-full py-10 sm:py-14 md:py-16 flex items-center justify-center">
        {/* Layer 1: Geometric circular reticle wireframe (NO TEXT) */}
        <div
          data-parallax-layer="1"
          className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-15"
        >
          <div className="w-48 sm:w-64 md:w-80 h-48 sm:h-64 md:h-80 border-2 border-dashed border-[var(--text-color)] rounded-full" />
        </div>

        {/* Layer 2: Diamond geometric accent frame (NO TEXT) */}
        <div
          data-parallax-layer="2"
          className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20"
        >
          <div className="w-32 sm:w-44 md:w-56 h-32 sm:h-44 md:h-56 border-2 border-[var(--accent-color)] rotate-45" />
        </div>

        {/* Layer 3: Central Transition Graphic Icon from reference snippet (NO TEXT) */}
        <div data-parallax-layer="3" className="relative z-10 flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 160 160"
            fill="none"
            className="w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 text-[var(--accent-color)] transition-transform duration-300 hover:scale-110"
          >
            <path
              d="M94.8284 53.8578C92.3086 56.3776 88 54.593 88 51.0294V0H72V59.9999C72 66.6273 66.6274 71.9999 60 71.9999H0V87.9999H51.0294C54.5931 87.9999 56.3777 92.3085 53.8579 94.8283L18.3431 130.343L29.6569 141.657L65.1717 106.142C67.684 103.63 71.9745 105.396 72 108.939V160L88.0001 160L88 99.9999C88 93.3725 93.3726 87.9999 100 87.9999H160V71.9999H108.939C105.407 71.9745 103.64 67.7091 106.12 65.1938L106.142 65.1716L141.657 29.6568L130.343 18.3432L94.8284 53.8578Z"
              fill="currentColor"
            />
          </svg>
        </div>
      </section>
    </div>
  );
}

export default ParallaxComponent;
