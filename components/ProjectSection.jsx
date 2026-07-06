"use client";

import { motion } from "framer-motion";
import TechStack from "./TechStack";

/* ── Utility: mount-triggered word reveal (NOT whileInView) ── */
function HeroReveal({ text, className, delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.2em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{
              duration: 0.7,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.1,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Utility: scroll-triggered word reveal (for body sections) ── */
function ScrollReveal({ text, className, delay = 0 }) {
  const words = text.split(" ");
  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.2em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.55,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.06,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

/* ── Section Header ──────────────────────────────── */
function SectionLabel({ children }) {
  return (
    <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-6">
      {children}
    </p>
  );
}

/* ── About Page Layout ───────────────────────────── */
function AboutLayout({ project }) {
  const skillEntries = project.skills ? Object.entries(project.skills) : [];

  return (
    <div className="px-6 md:px-0 pb-24">

      {/* ── Hero ───────────────────────────────────── */}
      <div className="relative mb-16 md:mb-20">
        {/* Availability badge */}
        <motion.div
          className="flex items-center gap-2 mb-8"
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <span className="pulse-dot w-2 h-2 rounded-full bg-green-500 inline-block flex-shrink-0" />
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-green-600">
            Available for Work
          </span>
        </motion.div>

        {/* Giant name — uses mount-triggered HeroReveal */}
        <h2
          className="font-sans font-black text-black leading-[0.88] tracking-tighter mb-6"
          style={{ fontSize: "clamp(3.5rem, 10vw, 9rem)" }}
        >
          <div className="overflow-hidden">
            <HeroReveal text="KUNDAN" className="block" delay={0.1} />
          </div>
          <div className="overflow-hidden mt-1">
            <HeroReveal text="CHAUDHARI" className="block" delay={0.2} />
          </div>
        </h2>

        {/* Role + blinking cursor */}
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
        >
          <span className="font-mono text-sm tracking-[0.3em] uppercase text-gray-500">
            UX Designer
          </span>
          <span className="cursor-blink font-mono text-sm text-gray-400 leading-none select-none">|</span>
        </motion.div>

        {/* Download Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <a
            href="/kundan.chaudhari.pdf"
            download="Kundan_Chaudhari_Resume.pdf"
            className="group inline-flex items-center gap-3 border border-black px-5 py-3 font-mono text-[11px] uppercase tracking-widest text-black hover:bg-black hover:text-white transition-colors duration-300"
          >
            <svg
              width="12"
              height="14"
              viewBox="0 0 12 14"
              fill="none"
              className="transition-transform duration-300 group-hover:translate-y-[2px]"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 1v9M2 7l4 4 4-4" />
              <line x1="1" y1="13" x2="11" y2="13" />
            </svg>
            Download Resume
          </a>
        </motion.div>
      </div>


      {/* ── Summary ─────────────────────────────────── */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <SectionLabel>Who I Am</SectionLabel>
        <p
          className="font-sans text-xl md:text-2xl text-black leading-relaxed border-l-2 border-black pl-6"
          style={{ maxWidth: "58ch" }}
        >
          {project.description}
        </p>
      </motion.div>

      {/* ── AI Expertise ─────────────────────────────── */}
      {project.aiExpertise && (
        <div className="mb-16">
          <SectionLabel>AI Expertise</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black">
            {project.aiExpertise.map((item, idx) => (
              <motion.div
                key={idx}
                className="border-b border-r border-black p-5 relative overflow-hidden group"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 1.1 + idx * 0.1 }}
              >
                {/* Hover fill */}
                <motion.div
                  className="absolute inset-0 bg-black origin-bottom"
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="relative z-10">
                  {/* Ghost index */}
                  <span className="absolute top-0 right-2 font-mono font-black text-5xl text-black/[0.05] select-none pointer-events-none group-hover:text-white/10 transition-colors">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-mono text-[11px] uppercase tracking-widest font-bold text-black group-hover:text-white mb-3 transition-colors">
                    {item.label}
                  </h4>
                  <p className="font-sans text-sm text-gray-600 group-hover:text-white/80 leading-relaxed transition-colors">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ── Conversion-Focused UX ────────────────────── */}
      {project.conversionUX && (
        <div className="mb-16">
          <SectionLabel>Conversion-Focused UX Thinking</SectionLabel>
          <div className="space-y-0 border-t border-black">
            {project.conversionUX.map((item, idx) => {
              const [title, ...rest] = item.split(" — ");
              const body = rest.join(" — ");
              return (
                <motion.div
                  key={idx}
                  className="border-b border-black p-5 flex flex-col md:flex-row md:items-start gap-3 group hover:bg-black transition-colors duration-300"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 1.5 + idx * 0.1 }}
                >
                  <span className="font-mono text-[10px] text-gray-300 group-hover:text-white/30 transition-colors flex-shrink-0 mt-1 w-6">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-black group-hover:text-white transition-colors block mb-1">
                      {title}
                    </span>
                    <span className="font-sans text-sm text-gray-600 group-hover:text-white/70 transition-colors leading-relaxed">
                      {body}
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* ── Skills Grid ──────────────────────────────── */}
      {skillEntries.length > 0 && (
        <div className="mb-16">
          <SectionLabel>Skills & Expertise</SectionLabel>
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-black">
            {skillEntries.map(([category, items], idx) => (
              <motion.div
                key={category}
                className="border-b border-r border-black p-5 relative"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.08 }}
              >
                <span className="absolute top-3 right-4 font-mono font-black text-5xl text-black/[0.04] select-none pointer-events-none leading-none">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h4 className="font-mono text-[10px] uppercase tracking-widest font-bold text-black mb-3">
                  {category}
                </h4>
                <p className="font-sans text-sm text-gray-700 leading-relaxed">
                  {items.join("  ·  ")}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ── Education Timeline ───────────────────────── */}
      {project.education && (
        <div className="mb-16">
          <SectionLabel>Education</SectionLabel>
          <div className="relative pl-6 border-l-2 border-black space-y-8">
            {project.education.map((edu, idx) => (
              <motion.div
                key={idx}
                className="relative"
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: idx * 0.1 }}
              >
                <span className="absolute -left-[29px] top-1.5 w-3 h-3 rounded-full bg-black border-2 border-white ring-1 ring-black" />
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1">
                  <div>
                    <h4 className="font-sans font-bold text-base text-black">{edu.degree}</h4>
                    <p className="font-sans text-sm text-gray-500 mt-0.5">{edu.school}</p>
                  </div>
                  <span className="font-mono text-xs text-black flex-shrink-0 mt-1 md:mt-0">{edu.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* ── Certifications ───────────────────────────── */}
      {project.certifications && (
        <div>
          <SectionLabel>Certifications</SectionLabel>
          <div className="flex flex-wrap gap-3">
            {project.certifications.map((cert, idx) => (
              <motion.span
                key={idx}
                className="font-mono text-[10px] uppercase tracking-wider border border-black px-3 py-2 text-black cursor-default"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.07 }}
                whileHover={{ backgroundColor: "#000", color: "#fff" }}
              >
                {cert}
              </motion.span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Default Project Layout ──────────────────────── */
function ProjectLayout({ project, index }) {
  return (
    <div className="px-6 md:px-0 mb-12 relative">
      {/* Ghost index number */}
      <span
        className="absolute -top-8 -left-4 font-sans font-black text-black/[0.04] select-none pointer-events-none leading-none hidden md:block"
        style={{ fontSize: "clamp(6rem, 22vw, 18rem)" }}
        aria-hidden
      >
        {String(index).padStart(2, "0")}
      </span>

      {/* Meta: category + year */}
      <motion.div
        className="flex items-center gap-4 mb-6"
        initial={{ opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400">UX / UI Design</span>
        <span className="font-mono text-[10px] text-gray-300">·</span>
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400">2026</span>
      </motion.div>

      {/* Title — mount-animated */}
      <h2
        className="font-sans font-black text-black leading-[0.9] tracking-tighter mb-8"
        style={{ fontSize: "clamp(2.5rem, 6vw, 5.5rem)" }}
      >
        {project.title.split(" ").map((word, i) => (
          <span key={i} className="inline-block overflow-hidden mr-[0.2em]">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.08 }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h2>

      {/* Description */}
      {project.description && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="mb-10"
        >
          <p
            className="font-sans text-lg md:text-xl text-gray-700 leading-relaxed border-l-2 border-black pl-6"
            style={{ maxWidth: "60ch" }}
          >
            {project.description}
          </p>
        </motion.div>
      )}

      {project.techStack && project.techStack.length > 0 && (
        <TechStack techStack={project.techStack} />
      )}
    </div>
  );
}

/* ── Main Export ─────────────────────────────────── */
export default function ProjectSection({ project, projectIndex }) {
  if (!project) return null;
  if (project.type === "about") return <AboutLayout project={project} />;
  return <ProjectLayout project={project} index={projectIndex} />;
}
