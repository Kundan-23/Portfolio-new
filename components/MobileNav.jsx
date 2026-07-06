"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export default function MobileNav({ projects, activeProject, setActiveProject, scrollProgress = 0 }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id) => {
    setActiveProject(id);
    setIsOpen(false);
  };

  const activeIndex = projects.findIndex((p) => p.id === activeProject);

  return (
    <>
      {/* ── Top header bar ─────────────────────── */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white">
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
          <h1 className="font-mono text-xs tracking-[0.3em] uppercase font-bold text-black">
            KUNDAN CHAUDHARI
          </h1>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="font-mono text-[10px] tracking-widest uppercase text-black"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={isOpen ? "close" : "menu"}
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -6, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="inline-block"
              >
                {isOpen ? "CLOSE" : "MENU"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        {/* Scroll progress line */}
        <div className="h-[2px] bg-gray-100">
          <motion.div
            className="h-full bg-black origin-left"
            style={{ scaleX: scrollProgress }}
          />
        </div>
      </header>

      {/* ── Full-screen nav overlay ─────────────── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-white md:hidden flex flex-col"
          >
            {/* Header inside overlay */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/10">
              <span className="font-mono text-xs tracking-[0.3em] uppercase font-bold">
                KUNDAN CHAUDHARI
              </span>
              <button
                onClick={() => setIsOpen(false)}
                className="font-mono text-[10px] tracking-widest uppercase"
              >
                CLOSE
              </button>
            </div>

            {/* Nav links — clip-path stagger reveal */}
            <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
              {projects.map((project, index) => (
                <div key={project.id} className="overflow-hidden py-1">
                  <motion.button
                    onClick={() => handleSelect(project.id)}
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.55,
                      ease: [0.16, 1, 0.3, 1],
                      delay: index * 0.07,
                    }}
                    className="group flex items-baseline gap-4 w-full text-left"
                  >
                    <span className="font-mono text-xs text-gray-300">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className={`font-mono text-3xl uppercase tracking-tight leading-none ${
                      activeProject === project.id ? "text-black" : "text-gray-300"
                    } group-active:text-black transition-colors`}>
                      {project.slug}
                    </span>
                  </motion.button>
                </div>
              ))}
            </nav>

            {/* Contact footer */}
            <motion.div
              className="px-8 pb-10 border-t border-black/10 pt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.4 }}
            >
              <p className="font-mono text-[10px] uppercase tracking-widest text-gray-400 mb-2">Contact</p>
              <a href="mailto:kundan7chaudhari@gmail.com" className="block font-mono text-xs text-black lowercase mb-1">
                kundan7chaudhari@gmail.com
              </a>
              <a href="tel:+917738213393" className="block font-mono text-xs text-black mb-4">
                +91 77382 13393
              </a>

              {/* Social icons */}
              <div className="flex items-center gap-3">
                <a
                  href="https://www.linkedin.com/in/kundanchaudhari2325/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-8 h-8 border border-black/20 flex items-center justify-center hover:bg-black transition-colors duration-200"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-black group-hover:text-white transition-colors">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/theshutter.bugg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group w-8 h-8 border border-black/20 flex items-center justify-center hover:bg-black transition-colors duration-200"
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" className="text-black group-hover:text-white transition-colors">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
              </div>
            </motion.div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Bottom tab bar ──────────────────────── */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-black/10 flex items-center overflow-x-auto no-scrollbar">
        {projects.map((project, index) => {
          const isActive = project.id === activeProject;
          return (
            <button
              key={project.id}
              onClick={() => setActiveProject(project.id)}
              className="relative flex-shrink-0 px-4 py-3 flex flex-col items-center gap-1 min-w-[80px]"
            >
              <span className="font-mono text-[8px] text-gray-400">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`font-mono text-[9px] uppercase tracking-wider truncate max-w-[68px] ${isActive ? "text-black font-bold" : "text-gray-400"}`}>
                {project.slug}
              </span>
              {isActive && (
                <motion.span
                  layoutId="bottom-tab-indicator"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-black"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
