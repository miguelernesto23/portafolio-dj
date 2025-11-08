"use client";

import { useState, useEffect, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "motion/react";

export default function InstagramSection() {
  const posts = [
    {
      id: "1",
      image: "/instagram-post-1.jpg",
      caption: "Late night studio sessions. New track dropping soon 🎧",
      likes: 2840,
      comments: 156,
      date: "2024-01-15",
    },
    {
      id: "2",
      image: "/instagram-post-2.jpg",
      caption: "Berlin techno vibes. What a night at Berghain 🖤",
      likes: 3921,
      comments: 203,
      date: "2024-01-10",
    },
    {
      id: "3",
      image: "/instagram-post-3.jpg",
      caption: "Vintage gear collection. The classics never die ⚡",
      likes: 4102,
      comments: 287,
      date: "2024-01-05",
    },
    {
      id: "4",
      image: "/instagram-post-4.jpg",
      caption: "Sunset set at the rooftop. Pure magic 🌅",
      likes: 5234,
      comments: 341,
      date: "2023-12-28",
    },
    {
      id: "5",
      image: "/instagram-post-5.jpg",
      caption: "New collaboration in the works. Stay tuned 🔥",
      likes: 3567,
      comments: 198,
      date: "2023-12-20",
    },
    {
      id: "6",
      image: "/instagram-post-6.jpg",
      caption: "Behind the decks. Where the magic happens ✨",
      likes: 4789,
      comments: 265,
      date: "2023-12-15",
    },
  ];

  const [likedPosts, setLikedPosts] = useState(new Set());
  const [isLoading, setIsLoading] = useState(true);

  // simulación de carga (skeleton)
  useEffect(() => {
    const timeout = setTimeout(() => {
      setIsLoading(false);
    }, 200); 

    return () => clearTimeout(timeout);
  }, []);

  const toggleLike = (postId) => {
    setLikedPosts((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  // animación por scroll con useInView
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, {
    once: false,
    amount: 0.25,
  });

  return (
    <motion.section
      ref={sectionRef}
      id="instagram"
      className="bg-black py-20 sm:py-24 px-4 sm:px-6"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          className="mb-12 sm:mb-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl font-bold uppercase tracking-tight mb-4">
            Instagram
          </h2>
          <p className="text-neutral-400 text-xs sm:text-sm uppercase tracking-widest">
            Follow the journey
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* SKELETON CARDS MIENTRAS CARGA */}
          {isLoading &&
            Array.from({ length: 6 }).map((_, index) => (
              <motion.div
                key={`skeleton-${index}`}
                className="bg-neutral-900 border border-white/5 rounded-xl sm:rounded-2xl overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                }
                transition={{
                  duration: 0.6,
                  delay: 0.1 + index * 0.05,
                }}
              >
                <div className="relative aspect-square bg-neutral-800 overflow-hidden">
                  <div className="absolute inset-0 bg-linear-to-r from-neutral-800 via-neutral-700 to-neutral-800 animate-pulse" />
                </div>
                <div className="p-4 sm:p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-neutral-700 animate-pulse" />
                    <div className="w-6 h-6 rounded-full bg-neutral-700 animate-pulse" />
                    <div className="w-6 h-6 rounded-full bg-neutral-700 animate-pulse" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-4 bg-neutral-700 rounded animate-pulse w-2/3" />
                    <div className="h-3 bg-neutral-800 rounded animate-pulse w-full" />
                    <div className="h-3 bg-neutral-800 rounded animate-pulse w-4/5" />
                  </div>
                  <div className="h-3 bg-neutral-800 rounded animate-pulse w-1/3" />
                </div>
              </motion.div>
            ))}

          {/* CARDS REALES CUANDO TERMINA LA CARGA */}
          {!isLoading &&
            posts.map((post, index) => {
              const isLiked = likedPosts.has(post.id);
              const displayLikes = post.likes + (isLiked ? 1 : 0);

              return (
                <motion.div
                  key={post.id}
                  className="group bg-neutral-900 border border-white/5 overflow-hidden hover:border-white/20 transition-all duration-300 hover:scale-[1.02] rounded-xl sm:rounded-2xl"
                  initial={{ opacity: 0, y: 30 }}
                  animate={
                    isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }
                  }
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + index * 0.07,
                  }}
                >
                  {/* Imagen */}
                  <div className="relative aspect-square overflow-hidden bg-neutral-950">
                    <div className="absolute inset-0 bg-neutral-800" />
                    <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Contenido */}
                  <div className="p-4 sm:p-6 space-y-4">
                    {/* Acciones */}
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className="transition-transform hover:scale-110"
                        aria-label="Like post"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill={isLiked ? "red" : "none"}
                          stroke={isLiked ? "red" : "white"}
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          className="w-6 h-6 transition-all"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 1 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </button>

                      <button
                        className="transition-transform hover:scale-110"
                        aria-label="Comment"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          stroke="white"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          className="w-6 h-6 hover:stroke-accent transition-colors"
                        >
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                      </button>

                      <button
                        className="transition-transform hover:scale-110"
                        aria-label="Share"
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          stroke="white"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          className="w-6 h-6 hover:stroke-accent transition-colors"
                        >
                          <path d="M22 2L11 13" />
                          <path d="M22 2L15 22l-4-9-9-4z" />
                        </svg>
                      </button>
                    </div>

                    {/* Estadísticas */}
                    <div className="space-y-1">
                      <p className="text-sm font-semibold">
                        {displayLikes.toLocaleString()} likes
                      </p>
                      <p className="text-sm text-neutral-300 line-clamp-2">
                        {post.caption}
                      </p>
                      <button className="text-sm text-neutral-500 hover:text-neutral-300 transition-colors">
                        View all {post.comments} comments
                      </button>
                    </div>

                    {/* Fecha */}
                    <p className="text-xs text-neutral-600 uppercase tracking-wider">
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </motion.div>
              );
            })}
        </div>

        {/* CTA Follow */}
        <motion.div
          className="mt-12 sm:mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <a
            href="https://instagram.com/_burda"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3 bg-white text-black uppercase tracking-widest text-xs sm:text-sm font-semibold hover:bg-transparent hover:text-white transition-all duration-300 hover:border-white border border-transparent"
          >
            Follow on Instagram
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
