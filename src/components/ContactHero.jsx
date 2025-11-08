"use client";

import { useState, useRef } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, useInView } from "motion/react";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const links = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/",
      icon: "bi bi-instagram",
      color: "hover:text-red-600",
    },
    {
      name: "Facebook",
      url: "https://www.facebook.com/",
      icon: "bi bi-facebook",
      color: "hover:text-blue-500",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/",
      icon: "bi bi-whatsapp",
      color: "hover:text-green-400",
    },
    {
      name: "Spotify",
      url: "https://open.spotify.com/",
      icon: "bi bi-spotify",
      color: "hover:text-green-400",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.3 });

  return (
    <motion.section
      ref={sectionRef}
      id="contact"
      className="py-20 sm:py-24 bg-[#050505]"
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          className="mb-12 sm:mb-16 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <div className="text-[10px] tracking-widest text-white/40">03 —</div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter uppercase">
            Contact
          </h2>
          <div className="hidden sm:block flex-1 h-px bg-white/10 ml-4 sm:ml-8" />
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Info izquierda */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -40 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight uppercase mb-4">
                Bookings & Collaborations
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Available for live performances, studio sessions, and creative
                collaborations worldwide. Let’s create something extraordinary
                together.
              </p>
            </div>

            <div className="pt-6 sm:pt-8 border-t border-white/10">
              <div className="text-xs tracking-widest uppercase text-muted-foreground mb-4">
                Connect
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {links.map((value, index) => (
                  <motion.a
                    key={index}
                    href={value.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-transparent p-2 text-xl"
                    initial={{ opacity: 0, y: 10 }}
                    animate={
                      isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }
                    }
                    transition={{
                      duration: 0.4,
                      delay: 0.3 + index * 0.1,
                    }}
                  >
                    <i className={`${value.icon} ${value.color}`}></i>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Formulario */}
          <motion.form
            onSubmit={handleSubmit}
            className="space-y-5 sm:space-y-6"
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 40 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {/* Nombre */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.4 }}
            >
              <input
                placeholder="NAME"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="bg-black border border-white/20 placeholder:text-white/40 placeholder:tracking-widest uppercase text-xs sm:text-sm w-full px-3 py-2 transition-all duration-300 focus:border-white/60 focus:shadow-[0_0_15px_rgba(255,255,255,0.25)] focus:outline-none"
              />
            </motion.div>

            {/* Email */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.5 }}
            >
              <input
                type="email"
                placeholder="EMAIL"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="bg-black border border-white/20 placeholder:text-white/40 placeholder:tracking-widest uppercase text-xs sm:text-sm w-full px-3 py-2 transition-all duration-300 focus:border-white/60 focus:shadow-[0_0_15px_rgba(173,216,230,0.3)] focus:outline-none"
              />
            </motion.div>

            {/* Mensaje */}
            <motion.div
              className="w-full"
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
              transition={{ delay: 0.6 }}
            >
              <textarea
                placeholder="MESSAGE"
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                rows={5}
                className="bg-black border border-white/20 placeholder:text-white/40 placeholder:tracking-widest uppercase text-xs sm:text-sm resize-none w-full px-3 py-2 transition-all duration-300 focus:border-white/60 focus:shadow-[0_0_20px_rgba(255,255,255,0.25)] focus:outline-none"
              />
            </motion.div>

            {/* Botón */}
            <motion.button
              type="submit"
              className="w-full uppercase tracking-wider bg-white text-black hover:bg-white/90 px-4 py-2 text-xs sm:text-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,255,255,0.25)]"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.8 }}
            >
              Send Message
            </motion.button>
          </motion.form>
        </div>
      </div>
    </motion.section>
  );
}
