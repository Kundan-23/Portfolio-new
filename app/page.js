"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import MobileNav from "@/components/MobileNav";
import MainContent from "@/components/MainContent";
import ProjectSection from "@/components/ProjectSection";
import GalleryCarousel from "@/components/GalleryCarousel";
import { projects } from "@/data/projects";

/* Black curtain that wipes in then out between project changes */
function PageCurtain({ trigger }) {
  return (
    <AnimatePresence>
      {trigger && (
        <motion.div
          key="curtain"
          className="fixed inset-0 z-[8000] bg-black pointer-events-none"
          initial={{ scaleX: 0, originX: "right" }}
          animate={{ scaleX: 1, originX: "right", transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] } }}
          exit={{ scaleX: 0, originX: "left", transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] } }}
        />
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  const [activeProjectId, setActiveProjectId] = useState(projects[0].id);
  const [displayedId, setDisplayedId] = useState(projects[0].id);
  const [curtainVisible, setCurtainVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pendingId = useRef(null);

  /* Cinematic curtain transition */
  const handleProjectChange = (id) => {
    if (id === activeProjectId) return;
    pendingId.current = id;
    setCurtainVisible(true);
    window.scrollTo({ top: 0, behavior: "instant" });

    // Curtain in: 350ms → swap content → curtain out: 350ms
    setTimeout(() => {
      setDisplayedId(id);
      setActiveProjectId(id);
      setCurtainVisible(false);
    }, 350);
  };

  const activeProject = projects.find((p) => p.id === displayedId);
  const projectIndex = projects.findIndex((p) => p.id === displayedId) + 1;

  return (
    <div className="min-h-screen bg-white">
      {/* Black curtain overlay */}
      <PageCurtain trigger={curtainVisible} />

      {/* Desktop sidebar */}
      <Sidebar
        projects={projects}
        activeProject={activeProjectId}
        setActiveProject={handleProjectChange}
      />

      {/* Mobile nav (top header + bottom tab bar) */}
      <MobileNav
        projects={projects}
        activeProject={activeProjectId}
        setActiveProject={handleProjectChange}
        scrollProgress={scrollProgress}
      />

      {/* Scrollable main content */}
      <MainContent onScrollProgress={setScrollProgress}>
        <AnimatePresence mode="wait">
          <motion.div
            key={displayedId}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProjectSection project={activeProject} projectIndex={projectIndex} />
            <GalleryCarousel media={activeProject?.media} />
          </motion.div>
        </AnimatePresence>
      </MainContent>
    </div>
  );
}
