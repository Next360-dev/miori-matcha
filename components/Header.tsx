"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 lg:px-[47px] py-6 transition-all duration-300 ${
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-[1505px] mx-auto flex items-center justify-between">
        {/* Left Nav */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="font-semibold text-brand-primary text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
          >
            Menu
          </a>
          <a
            href="#"
            className="font-semibold text-brand-primary text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
          >
            Our Story
          </a>
        </div>

        {/* Centered Logo */}
        <a href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
          <svg
            className="w-8 h-8 text-brand-primary mb-1"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M50 10C30 10 10 30 10 50C10 70 30 90 50 90C70 90 90 70 90 50C90 30 70 10 50 10ZM50 82C32.4 82 18 67.6 18 50C18 32.4 32.4 18 50 18C67.6 18 82 32.4 82 50C82 67.6 67.6 82 50 82Z"
              fill="currentColor"
            />
            <path
              d="M50 30C39 30 30 39 30 50C30 61 39 70 50 70C61 70 70 61 70 50C70 39 61 30 50 30ZM45 58V42L58 50L45 58Z"
              fill="currentColor"
            />
          </svg>
          <span className="text-brand-primary font-bold text-xl tracking-tighter">
            Miori
          </span>
        </a>

        {/* Right Nav */}
        <div className="flex items-center gap-8">
          <a
            href="#"
            className="font-semibold text-brand-primary text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
          >
            Contact
          </a>
          <button className="bg-brand-primary text-brand-accent px-6 py-2 rounded-full text-sm hover:opacity-90 transition-opacity">
            Order Now
          </button>
        </div>
      </nav>
    </header>
  );
}
