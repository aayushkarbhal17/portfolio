import React from "react";

export const HandsWatermark: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none overflow-hidden opacity-10 dark:opacity-15 flex items-center justify-center"
    >
      <svg
        viewBox="0 0 1200 600"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full object-cover scale-110"
      >
        {/* Left hand - God reaching out (Classical stippled / line engraving style) */}
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-white dark:text-white light:text-black">
          {/* Left arm & wrist contour */}
          <path d="M-50 360 C 80 340, 180 320, 260 300 C 320 285, 380 270, 440 255" />
          <path d="M-50 440 C 90 430, 200 410, 280 380 C 340 360, 400 330, 450 300" />
          {/* Thumb */}
          <path d="M420 250 C 440 240, 470 235, 495 242 C 510 247, 515 258, 505 268 C 490 280, 465 285, 445 285" />
          {/* Index finger pointing right */}
          <path d="M440 255 C 475 250, 520 245, 565 245 C 585 245, 595 252, 590 260 C 580 268, 550 272, 510 275 C 475 277, 450 280, 440 282" />
          {/* Middle finger curled */}
          <path d="M438 275 C 465 275, 495 278, 510 288 C 515 295, 510 302, 498 304 C 475 306, 450 300, 435 295" />
          {/* Ring finger */}
          <path d="M430 292 C 455 295, 480 300, 488 310 C 490 317, 482 322, 470 322 C 450 322, 430 312, 420 305" />
          {/* Little finger */}
          <path d="M415 308 C 435 315, 455 322, 460 330 C 462 336, 455 340, 442 338 C 425 334, 410 325, 405 318" />
          {/* Subtle shading crosshatches */}
          <path d="M300 310 L310 330 M330 305 L340 325 M360 295 L370 318 M390 285 L400 310" strokeWidth="0.8" opacity="0.6" />
          <path d="M440 260 L450 275 M465 258 L475 272 M490 255 L500 270" strokeWidth="0.8" opacity="0.6" />
        </g>

        {/* Right hand - Adam reaching back (Receptive gesture) */}
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className="text-white dark:text-white light:text-black">
          {/* Right arm & wrist contour */}
          <path d="M1250 420 C 1120 380, 1000 340, 900 310 C 840 290, 780 280, 730 275" />
          <path d="M1250 490 C 1110 470, 990 440, 890 390 C 820 360, 760 335, 715 315" />
          {/* Index finger drooping gently towards God's finger */}
          <path d="M730 275 C 690 272, 650 268, 620 268 C 608 268, 602 262, 608 255 C 618 248, 650 248, 690 252 C 720 255, 745 260, 760 268" />
          {/* Thumb extended upwards */}
          <path d="M740 265 C 730 250, 720 230, 715 210 C 712 198, 722 195, 732 205 C 745 220, 760 240, 770 260" />
          {/* Middle finger slightly bent */}
          <path d="M725 285 C 690 288, 660 290, 640 288 C 630 286, 628 278, 638 274 C 655 270, 685 272, 720 275" />
          {/* Ring finger */}
          <path d="M718 298 C 690 304, 665 306, 650 304 C 642 302, 640 295, 650 290 C 670 286, 695 288, 715 292" />
          {/* Little finger */}
          <path d="M710 312 C 685 318, 665 320, 655 318 C 648 316, 646 310, 655 305 C 670 300, 690 302, 705 308" />
          {/* Subtle shading crosshatches */}
          <path d="M880 320 L870 340 M850 315 L840 335 M820 305 L810 328 M790 295 L780 320" strokeWidth="0.8" opacity="0.6" />
          <path d="M710 270 L700 285 M680 265 L670 280 M650 262 L640 276" strokeWidth="0.8" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
};

