"use client";

import { useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "motion/react";

export function StorySection() {
  // referencia al section
  const sectionRef = useRef(null);

  // hook de motion/react para detectar si está en viewport
  const isInView = useInView(sectionRef, {
    once: false,
    amount: 0.25, // porcentaje del elemento visible para activarse
  });

  return (
    <motion.section
      ref={sectionRef}
      id="story"
      className="relative bg-black py-20 sm:py-24 lg:py-32"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-12 max-w-7xl">
        {/* Section Title */}
        <motion.div
          className="mb-12 sm:mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-light tracking-wider uppercase mb-4">
            Historia
          </h2>
          <div className="w-16 sm:w-24 h-px bg-white/40" />
        </motion.div>

        {/* Story Grid */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 lg:mb-32 mb-24">
          {/* Main Story */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className="relative">
              <div className="absolute -left-4 sm:-left-6 top-0 w-1 h-full bg-linear-to-b from-white/60 via-white/20 to-transparent" />
              <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/80 font-light">
                Desde los underground clubs de Berlín hasta los principales
                festivales europeos, mi viaje en la música electrónica comenzó
                hace más de una década. Lo que empezó como una pasión por
                mezclar vinilos en sótanos oscuros, se transformó en una
                búsqueda constante por crear atmósferas únicas que conecten con
                las emociones más profundas del público.
              </p>
            </div>
            <p className="text-base sm:text-lg md:text-xl leading-relaxed text-white/60 font-light">
              Mi sonido fusiona el techno industrial con elementos ambient y
              electrónica experimental, creando paisajes sonoros que transportan
              a los oyentes a dimensiones paralelas. Cada set es una narrativa
              cuidadosamente construida, donde cada track es un capítulo en una
              historia que se despliega en la pista de baile.
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div
            className="space-y-8 sm:space-y-10"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="border border-white/10 p-5 sm:p-6 hover:border-white/30 transition-colors duration-500">
              <div className="text-xs sm:text-sm uppercase tracking-widest text-white/40 mb-2">
                2015
              </div>
              <h3 className="text-xl sm:text-2xl font-light mb-3 uppercase">
                Primeros Sets
              </h3>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Debut en clubs underground de la escena local, experimentando
                con sonidos oscuros y atmósferas cinematográficas.
              </p>
            </div>

            <div className="border border-white/10 p-5 sm:p-6 hover:border-white/30 transition-colors duration-500">
              <div className="text-xs sm:text-sm uppercase tracking-widest text-white/40 mb-2">
                2018
              </div>
              <h3 className="text-xl sm:text-2xl font-light mb-3 uppercase">
                Debut Discográfico
              </h3>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Lanzamiento del primer EP en un sello independiente europeo,
                recibiendo soporte de artistas internacionales.
              </p>
            </div>

            <div className="border border-white/10 p-5 sm:p-6 hover:border-white/30 transition-colors duration-500">
              <div className="text-xs sm:text-sm uppercase tracking-widest text-white/40 mb-2">
                2022
              </div>
              <h3 className="text-xl sm:text-2xl font-light mb-3 uppercase">
                Festival Circuit
              </h3>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Presentaciones en festivales principales y residencias en clubs
                icónicos de Europa, consolidando un sonido único.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Curiosities */}
        <div>
          <h3 className="text-3xl sm:text-4xl md:text-5xl font-light tracking-wider uppercase mb-10 sm:mb-12">
            Curiosidades
          </h3>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Curiosity 1 */}
            <motion.div
              className="group relative overflow-hidden border border-white/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.25 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                01
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Coleccionista de Vinilos
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Poseo una colección de más de 2000 vinilos de techno y
                electrónica experimental de los años 90 y 2000, muchos de ellos
                rarezas imposibles de encontrar.
              </p>
            </motion.div>

            {/* Curiosity 2 */}
            <motion.div
              className="group relative overflow-hidden border border-white/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                02
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Productor Nocturno
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Toda mi música es producida exclusivamente entre la medianoche y
                el amanecer. Creo que la energía de la noche se plasma en cada
                beat y sintetizador.
              </p>
            </motion.div>

            {/* Curiosity 3 */}
            <motion.div
              className="group relative overflow-hidden border border-white/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                03
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Setup Analógico
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Mis sets combinan equipos digitales con sintetizadores modulares
                analógicos vintage, creando texturas únicas que no pueden
                replicarse solo con software.
              </p>
            </motion.div>

            {/* Curiosity 4 */}
            <motion.div
              className="group relative overflow-hidden border border_WHITE/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                04
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Cinéfilo Obsesivo
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Cada track está inspirado en películas de ciencia ficción y
                noir. Los nombres de mis producciones son referencias directas a
                escenas icónicas del cine.
              </p>
            </motion.div>

            {/* Curiosity 5 */}
            <motion.div
              className="group relative overflow-hidden border border-white/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.45 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                05
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Maratones de 8 Horas
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                Mis sesiones más memorables han sido sets maratonicos de 8 horas
                donde exploro desde ambient hasta hard techno, llevando al
                público por un viaje sónico completo.
              </p>
            </motion.div>

            {/* Curiosity 6 */}
            <motion.div
              className="group relative overflow-hidden border border-white/10 p-6 sm:p-8 hover:border-white/30 transition-all duration-500"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-white/40 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              <div className="text-5xl sm:text-6xl lg:text-7xl font-light text_WHITE/10 mb-4">
                06
              </div>
              <h4 className="text-lg sm:text-xl uppercase tracking-wide mb-4 font-light">
                Colaboraciones Secretas
              </h4>
              <p className="text-sm sm:text-base text-white/60 leading-relaxed">
                He trabajado bajo seudónimos en proyectos con artistas
                reconocidos de la escena internacional, manteniendo el anonimato
                para experimentar libremente.
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-px h-64 sm:h-80 lg:h-96 bg-linear-to-b from-transparent via-white/20 to-transparent" />
      <div className="absolute bottom-1/4 left-0 w-px h-64 sm:h-80 lg:h-96 bg-linear-to-b from-transparent via-white/20 to-transparent" />
    </motion.section>
  );
}
