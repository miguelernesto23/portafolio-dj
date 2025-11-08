"use client";

// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "motion/react";
import { useRef, useState, useEffect } from "react";

const tracks = [
  {
    id: 1,
    title: "Midnight Frequency",
    year: "2024",
    label: "Underground Records",
    duration: "5:12",
    artwork: "/dark-electronic-music-album-cover-minimal.jpg",
  },
  {
    id: 2,
    title: "Shadow Dance",
    year: "2024",
    label: "Noir Label",
    duration: "4:45",
    artwork: "/noir-techno-album-artwork-dark.jpg",
  },
  {
    id: 3,
    title: "Digital Horizon",
    year: "2023",
    label: "Future Sounds",
    duration: "6:20",
    artwork: "/futuristic-electronic-music-cover-black.jpg",
  },
  {
    id: 4,
    title: "Echo Chamber",
    year: "2023",
    label: "Underground Records",
    duration: "5:38",
    artwork: "/minimalist-techno-album-art-monochrome.jpg",
  },
  {
    id: 5,
    title: "Neon Dreams",
    year: "2023",
    label: "Cyber Collective",
    duration: "4:55",
    artwork: "/cyberpunk-electronic-album-cover-dark.jpg",
  },
  {
    id: 6,
    title: "Afterhours",
    year: "2022",
    label: "Midnight Sessions",
    duration: "7:10",
    artwork: "/afterhours-deep-house-album-artwork-minimal.jpg",
  },
];

export function TracksSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [loading, setLoading] = useState(true);

  // Simula carga de datos
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const skeletons = Array(6).fill(null);

  return (
    <motion.section
      ref={ref}
      id="music"
      className="py-20 sm:py-24 bg-[#050505] border-b border-white/5"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section header */}
        <motion.div
          className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="text-[10px] tracking-widest text-white/40">02 —</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter uppercase">
            Tracks
          </h2>
          <div className="hidden sm:block flex-1 h-px bg-white/10 ml-4 sm:ml-8" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? skeletons.map((_, i) => (
                <motion.div
                  key={i}
                  className="bg-black border border-white/10 rounded-sm overflow-hidden animate-pulse"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="aspect-square bg-white/5" />
                  <div className="p-6 space-y-3">
                    <div className="h-5 w-3/4 bg-white/10 rounded" />
                    <div className="h-3 w-1/2 bg-white/5 rounded" />
                    <div className="h-px bg-white/10 my-3" />
                    <div className="flex justify-between">
                      <div className="h-3 w-10 bg-white/5 rounded" />
                      <div className="h-3 w-8 bg_WHITE/5 rounded" />
                    </div>
                  </div>
                </motion.div>
              ))
            : tracks.map((track, index) => (
                <motion.div
                  key={track.id}
                  className="group relative bg-black border border-white/10 hover:border-white/30 transition-all duration-500 overflow-hidden hover:shadow-[0_0_25px_rgba(255,255,255,0.1)] rounded-sm"
                  initial={{ opacity: 0, y: 40 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: 0.2 + index * 0.1,
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="relative aspect-square overflow-hidden bg-black">
                    <img
                      src={track.artwork}
                      alt={track.title}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent opacity-70" />

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-accent/90 hover:bg-accent border-2 border-white/20 backdrop-blur-sm shadow-[0_0_20px_rgba(255,255,255,0.15)] text-sm sm:text-base"
                        aria-label="Play track"
                      >
                        ▶
                      </button>
                    </div>

                    <div className="absolute top-3 right-3 sm:top-4 sm:right-4 flex items-center gap-1">
                      <div
                        className="w-1 h-3 bg-accent animate-pulse"
                        style={{ animationDelay: "0ms" }}
                      />
                      <div
                        className="w-1 h-4 bg-accent animate-pulse"
                        style={{ animationDelay: "150ms" }}
                      />
                      <div
                        className="w-1 h-2 bg-accent animate-pulse"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>

                  <div className="p-5 sm:p-6 space-y-3">
                    <div>
                      <h3 className="font-bold tracking-tight uppercase text-base sm:text-lg leading-tight mb-2">
                        {track.title}
                      </h3>
                      <div className="text-[10px] sm:text-xs tracking-widest text-muted-foreground uppercase">
                        {track.label}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-white/5">
                      <span className="text-[10px] sm:text-xs tracking-wider text-muted-foreground">
                        {track.year}
                      </span>
                      <span className="text-[10px] sm:text-xs tracking-wider text-muted-foreground tabular-nums">
                        {track.duration}
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
        </div>
      </div>
    </motion.section>
  );
}
