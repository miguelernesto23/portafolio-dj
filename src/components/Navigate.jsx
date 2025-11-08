"use client";

import React, { useEffect, useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "motion/react";

export default function Navigate() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  const links = ["home", "story", "music", "instagram", "contact"];

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/80 backdrop-blur-md border-b border-white/10"
          : "bg-transparent"
      }`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-4">
        <button
          onClick={() => scrollToSection("home")}
          className="text-lg sm:text-xl font-bold tracking-wider uppercase hover:text-accent transition-colors"
        >
          Dj-Burda
        </button>
        {/* Desktop menu */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8">
          {links.map((item) => (
            <button
              key={item}
              onClick={() => scrollToSection(item)}
              className="text-[11px] lg:text-xs uppercase tracking-widest hover:text-accent transition-colors relative group"
            >
              {item}
              <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300" />
            </button>
          ))}
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => setIsOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em]"
            aria-label="Toggle menu"
          >
            {isOpen ? "CLOSE" : "MENU"}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden border-t border-white/10 bg-black/90 backdrop-blur-md">
          <div className="container mx-auto px-4 py-3 flex flex-col gap-2">
            {links.map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="w-full text-left text-xs uppercase tracking-widest py-2 hover:text-accent transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </motion.nav>
  );
}
