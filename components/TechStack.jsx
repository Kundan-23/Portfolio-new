"use client";

import { motion } from "framer-motion";

export default function TechStack({ techStack }) {
  if (!techStack || techStack.length === 0) return null;

  return (
    <motion.div
      className="mt-10"
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-gray-400 mb-4">
        Technology Stack
      </p>
      <ul className="flex flex-wrap gap-2">
        {techStack.map((tech, index) => (
          <motion.li
            key={index}
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: index * 0.05 }}
            whileHover={{ rotate: 1, backgroundColor: "#000", color: "#fff" }}
            className="font-mono text-[10px] uppercase tracking-widest text-black border border-black px-3 py-1.5 transition-colors cursor-default"
          >
            {tech}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
