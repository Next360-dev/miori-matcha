"use client";

import { ArrowUpRight } from "lucide-react";

export default function Showcase() {
  return (
    <section className="relative w-full overflow-hidden pb-10 bg-white">
      <div className="flex flex-col lg:flex-row items-center lg:items-start gap-4 lg:gap-0 w-full max-w-[1505px] mx-auto px-4 lg:px-[47px]">
        {/* Image 1: Ceremonial Matcha */}
        <div
          className="w-full lg:w-[20%] h-[422px] flex-shrink-0"
          data-animation-on-scroll=""
          style={{ transitionDelay: "100ms" }}
        >
          <img
            src="https://images.unsplash.com/photo-1577373288412-306dcd07f871?w=325&h=528&fit=crop"
            alt="Ceremonial Matcha"
            className="w-full h-full object-cover rounded-t-[18.8px]"
          />
        </div>

        {/* Image 2: Iced Matcha Latte */}
        <div
          className="w-full lg:w-[25%] h-[422px] flex-shrink-0"
          data-animation-on-scroll=""
          style={{ transitionDelay: "250ms" }}
        >
          <img
            src="https://images.pexels.com/photos/30494461/pexels-photo-30494461.jpeg?w=485&h=528&fit=crop"
            alt="Iced Matcha Latte"
            className="w-full h-full object-cover rounded-t-[18.8px] lg:ml-[-0.6px]"
          />
        </div>

        {/* Info Card (Deep Forest Green) */}
        <div
          className="w-full lg:w-[30%] h-[423px] flex-shrink-0 flex flex-col justify-between p-12 bg-brand-primary rounded-t-[18.8px] lg:ml-[-0.2px]"
          data-animation-on-scroll=""
          style={{ transitionDelay: "400ms" }}
        >
          <div>
            <a
              href="#"
              className="custom-button-hover inline-flex items-center justify-center bg-brand-accent text-brand-primary px-8 py-3 rounded-full text-[18.8px] transition-all duration-300 font-semibold"
            >
              Explore Matcha
              <ArrowUpRight className="arrow-icon ml-2 w-4 h-4 transition-transform duration-300" />
            </a>
          </div>

          <div className="text-brand-accent text-[18.8px] leading-[22.6px] font-medium">
            <p>
              82 Zen Way. Kyoto District,
              <br />
              San Francisco, CA 94107
            </p>
          </div>
        </div>

        {/* Image 3: Teahouse Interior */}
        <div
          className="w-full lg:w-[25%] h-[423px] flex-shrink-0"
          data-animation-on-scroll=""
          style={{ transitionDelay: "550ms" }}
        >
          <img
            src="https://images.unsplash.com/photo-1620434167765-f3fd9293baa5?w=483&h=529&fit=crop"
            alt="Teahouse Interior"
            className="w-full h-full object-cover rounded-t-[18.8px] lg:ml-[-1.5px]"
          />
        </div>
      </div>
    </section>
  );
}
