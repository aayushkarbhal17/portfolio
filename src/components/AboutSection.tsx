import React from "react";
import { Download } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { Reticle } from "./Reticle";
import { IDCardLanyard } from "./ui/id-card-lanyard";

export const AboutSection: React.FC = () => {
  const { heading, paragraphs } = PORTFOLIO_DATA.about;
  const { resumeUrl } = PORTFOLIO_DATA.personal;

  const handleDownload = () => {
    if (resumeUrl && resumeUrl !== "#") {
      const link = document.createElement("a");
      link.href = resumeUrl;
      link.download = "Aayush_Karbhal_Resume.pdf";
      link.click();
    } else {
      window.print();
    }
  };

  return (
    <section
      id="about"
      className="relative min-h-0 sm:min-h-screen flex flex-col justify-center px-5 sm:px-12 md:px-20 lg:px-28 xl:px-36 py-14 sm:py-28 overflow-hidden select-none border-t-2 border-black"
    >
      {/* Left Column: Written Story & Resume Download */}
      <div className="relative z-10 w-full lg:max-w-[56%] xl:max-w-[54%] flex flex-col">
        {/* Large Heading: "About Me" */}
        <h2 className="text-4xl sm:text-7xl md:text-8xl font-black tracking-tight mb-7 sm:mb-14">
          <span className="text-[var(--heading-color)]">{heading.bold}</span>{" "}
          <span className="text-[var(--accent-color)]">{heading.light}</span>
        </h2>

        {/* Written content only with comfortable reading width and generous line spacing */}
        <div className="space-y-5 sm:space-y-10 text-base sm:text-2xl md:text-[1.75rem] font-normal leading-relaxed sm:leading-[1.75] text-[var(--text-color)]">
          {/* Paragraph 1 */}
          <p className="relative">
            {paragraphs[0]}
            {/* Small decorative reticle as shown in reference */}
            <span className="inline-block align-middle ml-3">
              <Reticle size={28} />
            </span>
          </p>

          {/* Paragraph 2 */}
          <p>{paragraphs[1]}</p>

          {/* Paragraph 3 */}
          <p>{paragraphs[2]}</p>
        </div>

        {/* Resume Download Button */}
        <div className="mt-9 sm:mt-16">
          <button
            onClick={handleDownload}
            className="neo-btn w-full sm:w-auto justify-center inline-flex items-center gap-3 px-7 sm:px-10 py-3.5 sm:py-4.5 bg-[var(--accent-color)] text-black font-extrabold text-base sm:text-xl cursor-pointer rounded-xs"
            aria-label="Download Resume"
          >
            <span>Download Resume</span>
            <Download className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* Right Blank Part: Minimal Developer ID Card (Directly controlled by ID_CARD_CONFIG) */}
      <div className="hidden lg:flex absolute right-4 sm:right-8 md:right-10 lg:right-12 xl:right-20 top-0 bottom-0 w-[42%] xl:w-[40%] pointer-events-none z-20 overflow-visible">
        <IDCardLanyard
          name="Aayush Karbhal"
          role="Full Stack Developer"
          brand="AAYUSH KARBHAL"
          brandTagline="Software & Systems"
          pillars={["Architect", "Scale", "Ship"]}
          location="Mumbai, IN"
          idNumber="AK-2026-DEV"
          validThru="12/2029"
          site="aayushkarbhal.dev"
          avatarUrl="/images/avatar.jpg"
          qrCodeUrl="/images/qr-code.png"
          githubUrl={PORTFOLIO_DATA.personal.github}
          linkedinUrl={PORTFOLIO_DATA.personal.linkedin}
          emailUrl={PORTFOLIO_DATA.personal.email}
        />
      </div>
    </section>
  );
};

export default AboutSection;
