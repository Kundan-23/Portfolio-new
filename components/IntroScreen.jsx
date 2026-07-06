"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = sessionStorage.getItem("kc-intro-seen");
    if (!seen) {
      setVisible(true);
      sessionStorage.setItem("kc-intro-seen", "1");
      const t = setTimeout(() => setVisible(false), 2600);
      return () => clearTimeout(t);
    }
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[99999] bg-white flex items-center justify-center"
          initial={{ x: "0%" }}
          exit={{ x: "-100%" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 1.8 }}
        >
          {/* Monogram SVG */}
          <svg
            viewBox="0 0 200 120"
            className="w-48 h-28"
            fill="none"
            stroke="#000"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* K */}
            <line className="stroke-draw" style={{ animationDelay: "0ms" }}    x1="20" y1="15" x2="20" y2="105" />
            <line className="stroke-draw" style={{ animationDelay: "200ms" }}  x1="20" y1="60" x2="60" y2="15"  />
            <line className="stroke-draw" style={{ animationDelay: "400ms" }}  x1="20" y1="60" x2="60" y2="105" />
            {/* C */}
            <path className="stroke-draw" style={{ animationDelay: "600ms" }}  d="M 155 25 A 40 40 0 1 0 155 95" />
          </svg>

          {/* Tagline */}
          <motion.p
            className="absolute bottom-12 left-1/2 -translate-x-1/2 font-mono text-xs tracking-[0.4em] uppercase text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Portfolio · 2026
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
