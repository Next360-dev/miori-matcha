"use client";

export default function Hero() {
  return (
    <div
      id="hero-section"
      className="relative w-full min-h-[423.5px] bg-white flex flex-col justify-start overflow-hidden"
    >
      <div className="max-w-[1505px] mx-auto w-full px-4 lg:px-[47px] pt-[141px]">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between">
          {/* Main Heading */}
          <div data-animation-on-scroll="">
            <h1
              className="text-brand-primary font-black leading-[0.75] tracking-[-0.02em]"
              style={{
                fontSize: "clamp(98px, 19.8vw, 303px)",
                fontFamily: "'Georgia', 'Times New Roman', serif",
                marginLeft: "-0.05em",
              }}
            >
              Miori
            </h1>
          </div>

          {/* Subheading Tagline */}
          <div
            data-animation-on-scroll=""
            className="mt-8 lg:mt-0 lg:max-w-[420px] pb-[20px]"
          >
            <p
              className="text-brand-primary leading-tight font-normal"
              style={{
                fontSize: "clamp(24px, 3.5vw, 42px)",
                fontFamily: "'Georgia', 'Times New Roman', serif",
              }}
            >
              Ceremonial Grade Matcha &amp; Teahouse
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
