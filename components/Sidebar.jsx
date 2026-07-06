"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MarqueeStrip from "./MarqueeStrip";

const NAME = ["K", "U", "N", "D", "A", "N"];
const SURNAME = ["C", "H", "A", "U", "D", "H", "A", "R", "I"];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.3 } },
};

const charVariants = {
  hidden: { y: "100%", opacity: 0 },
  visible: { y: "0%", opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const navVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.8 } },
};

const navItemVariants = {
  hidden: { x: -12, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

export default function Sidebar({ projects, activeProject, setActiveProject }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [thumbPos, setThumbPos] = useState({ x: 0, y: 0 });
  const sidebarRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = sidebarRef.current?.getBoundingClientRect();
    if (rect) {
      setThumbPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    }
  };

  const hoveredProject = projects.find((p) => p.id === hoveredId);
  const thumbSrc = hoveredProject?.media?.[0]?.url;

  return (
    <aside
      ref={sidebarRef}
      onMouseMove={handleMouseMove}
      className="hidden md:flex flex-col w-[22%] h-screen fixed left-0 top-0 border-r border-black/10 bg-white z-40 pt-12 pb-6 px-8 overflow-hidden"
    >
      {/* Ghost project image that follows cursor */}
      <AnimatePresence>
        {hoveredId && thumbSrc && (
          <motion.div
            key={hoveredId}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute z-50 w-40 aspect-video overflow-hidden border border-black/10 shadow-2xl"
            style={{ left: thumbPos.x + 16, top: thumbPos.y - 60 }}
          >
            <img
              src={thumbSrc}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Name block */}
      <div className="mb-12 flex-shrink-0">
        <div className="overflow-hidden">
          <motion.div
            className="flex font-mono text-base font-bold tracking-widest text-black leading-none"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {NAME.map((c, i) => (
              <motion.span key={i} variants={charVariants} className="inline-block">
                {c}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <div className="overflow-hidden mt-[2px]">
          <motion.div
            className="flex font-mono text-base font-bold tracking-widest text-black leading-none"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {SURNAME.map((c, i) => (
              <motion.span key={i} variants={charVariants} className="inline-block">
                {c}
              </motion.span>
            ))}
          </motion.div>
        </div>
        <motion.p
          className="font-mono text-[10px] mt-3 text-gray-400 tracking-[0.25em] uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          UX Designer · 2026
        </motion.p>
      </div>

      {/* Navigation */}
      <motion.nav
        className="flex flex-col gap-1 flex-grow"
        variants={navVariants}
        initial="hidden"
        animate="visible"
      >
        {projects.map((project, index) => {
          const isActive = activeProject === project.id;
          return (
            <motion.div key={project.id} variants={navItemVariants}>
              <button
                onClick={() => setActiveProject(project.id)}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group flex items-center gap-3 w-full py-2 relative"
              >
                {/* Index number / arrow */}
                <span className="font-mono text-[10px] text-gray-300 w-5 text-right flex-shrink-0 transition-colors duration-200 group-hover:text-black">
                  <AnimatePresence mode="wait">
                    {hoveredId === project.id ? (
                      <motion.span
                        key="arrow"
                        initial={{ y: 4, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -4, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="inline-block"
                      >
                        →
                      </motion.span>
                    ) : (
                      <motion.span
                        key="num"
                        initial={{ y: 4, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -4, opacity: 0 }}
                        transition={{ duration: 0.15 }}
                        className="inline-block"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>

                {/* Label */}
                <span className="relative font-mono text-[11px] uppercase tracking-widest text-left">
                  <span className={`transition-colors duration-200 ${isActive ? "text-black font-bold" : "text-gray-400 group-hover:text-black"}`}>
                    {project.slug}
                  </span>
                  {/* Active underline that scales in */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-[2px] left-0 h-[1px] w-full bg-black origin-left"
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </span>
              </button>
            </motion.div>
          );
        })}
      </motion.nav>

      {/* Contact footer */}
      <motion.div
        className="flex-shrink-0 space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <div className="border-t border-black/10 pt-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2">Contact</p>
          <div className="flex flex-col gap-1 mb-3">
            <a
              href="mailto:kundan7chaudhari@gmail.com"
              className="font-mono text-[10px] text-black hover:text-gray-500 transition-colors tracking-wide lowercase"
            >
              kundan7chaudhari@gmail.com
            </a>
            <a
              href="tel:+917738213393"
              className="font-mono text-[10px] text-black hover:text-gray-500 transition-colors tracking-wide"
            >
              +91 77382 13393
            </a>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-3 mt-2">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/kundanchaudhari2325/"
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="group w-7 h-7 border border-black/20 flex items-center justify-center hover:bg-black hover:border-black transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-black group-hover:text-white transition-colors">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/theshutter.bugg/"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
              className="group w-7 h-7 border border-black/20 flex items-center justify-center hover:bg-black hover:border-black transition-colors duration-200"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-black group-hover:text-white transition-colors">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
          </div>
        </div>


        {/* Marquee */}
        <div className="border-t border-black/10 pt-3">
          <MarqueeStrip
            items={["Kundan Chaudhari", "UX Designer", "Mumbai, India", "Available for Work"]}
          />
        </div>
      </motion.div>
    </aside>
  );
}
