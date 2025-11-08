/* eslint-disable no-unused-vars */
"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });

  return (
    <motion.footer
      ref={ref}
      className="py-10 sm:py-12 border-t border-white/5"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          className="flex flex-col items-center gap-3 sm:gap-4 text-center"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <motion.p
            className="text-[11px] sm:text-xs text-muted-foreground tracking-wider"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            © 2025 Marcus Shadow. All rights reserved.
          </motion.p>

          <motion.p
            className="text-[9px] sm:text-[10px] text-white/30 tracking-widest"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            Made with ♥ for the underground
          </motion.p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
