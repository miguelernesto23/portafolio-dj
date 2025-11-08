/* eslint-disable no-unused-vars */
"use client";

import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex items-center border-b border-white/5 overflow-hidden min-h-[80vh] md:min-h-screen pt-24 md:pt-0"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12 items-center">
          {/* Imagen con animación */}
          <motion.div
            className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-square overflow-hidden max-w-sm mx-auto lg:max-w-none"
            initial={{ opacity: 0, scale: 1.05, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <img
              src="/black-and-white-portrait-of-dj-in-shadow-dramatic-.jpg"
              alt="DJ Portrait"
              className="w-full h-full object-cover grayscale"
            />
            <div className="absolute top-4 left-4 text-[10px] tracking-widest text-white/60">
              LAT 40.7128° N
            </div>
            <div className="absolute bottom-4 right-4 w-2 h-2 rounded-full bg-accent animate-pulse" />
            <div className="absolute top-1/2 right-0 w-px h-24 sm:h-32 bg-white/20" />
          </motion.div>

          {/* Contenido con animación escalonada */}
          <motion.div
            className="space-y-6 sm:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
          >
            <div className="space-y-4">
              <motion.div
                className="flex items-center gap-3 justify-center lg:justify-start"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <div className="w-6 sm:w-8 h-px bg-accent" />
                <span className="text-[10px] sm:text-xs tracking-[0.3em] uppercase text-muted-foreground">
                  Electronic Music Artist
                </span>
              </motion.div>

              <motion.h1
                className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-bold tracking-tighter uppercase leading-none text-balance"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
              >
                Luis
              </motion.h1>

              <motion.p
                className="text-sm sm:text-base md:text-lg tracking-wide uppercase text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
              >
                DJ / Music Producer
              </motion.p>

              <motion.p
                className="text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
              >
                Crafting immersive soundscapes that blur the line between
                darkness and light.
              </motion.p>
            </div>

            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 my-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
            >
              <button className="uppercase tracking-wider bg-white text-black hover:bg-white/90 px-5 py-2 text-xs sm:text-sm">
                Listen Now
              </button>
              <button className="uppercase tracking-wider transition text-white hover:bg-white hover:text-black bg-transparent px-5 py-2 text-xs sm:text-sm border border-white">
                Book Me
              </button>
            </motion.div>

            <motion.div
              className="pt-6 sm:pt-8 flex items-center gap-3 sm:gap-4 text-[9px] sm:text-[10px] tracking-widest text-white/40 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4 }}
            >
              <div>01 —</div>
              <div className="w-10 sm:w-12 h-px bg-white/20" />
              <div>INTRO</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Línea inferior decorativa */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ duration: 1.2, ease: "easeOut", delay: 0.8 }}
      />
    </section>
  );
}
