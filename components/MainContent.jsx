"use client";

import { useEffect, useCallback } from "react";
import { useScroll, useTransform, motion } from "framer-motion";
import { useRef } from "react";

export default function MainContent({ children, onScrollProgress }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();

  // Wire scroll progress up to parent (for mobile nav progress bar)
  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      onScrollProgress?.(v);
    });
    return unsub;
  }, [scrollYProgress, onScrollProgress]);

  return (
    <>
      {/* Right-edge scroll progress bar — desktop only */}
      <div className="hidden md:block fixed right-0 top-0 w-[3px] h-full bg-gray-100 z-30 pointer-events-none">
        <motion.div
          className="w-full bg-black origin-top"
          style={{ scaleY: scrollYProgress, height: "100%" }}
        />
      </div>

      <main
        ref={ref}
        className="md:ml-[22%] w-full bg-white"
      >
        <div className="max-w-5xl mx-auto pt-28 md:pt-20 pb-32 md:pb-24 px-6 md:px-12">
          {children}
        </div>
      </main>
    </>
  );
}
