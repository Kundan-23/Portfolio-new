"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

/* ── Clip-path wipe slide variants ─────── */
const slideVariants = {
  enter: (dir) => ({
    clipPath: dir > 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
    opacity: 1,
  }),
  center: {
    clipPath: "inset(0 0% 0 0%)",
    opacity: 1,
    transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
  },
  exit: (dir) => ({
    clipPath: dir < 0 ? "inset(0 0 0 100%)" : "inset(0 100% 0 0)",
    opacity: 1,
    transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
  }),
};

const lightboxVariants = {
  hidden: { opacity: 0, scale: 0.97 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, scale: 0.97, transition: { duration: 0.25 } },
};

export default function GalleryCarousel({ media }) {
  const [[page, direction], setPage] = useState([0, 0]);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!media || media.length === 0) return null;

  const count = media.length;
  const idx = ((page % count) + count) % count;

  const paginate = useCallback((newDir) => {
    setPage(([p]) => [p + newDir, newDir]);
  }, []);

  const goTo = useCallback((targetIdx) => {
    const currentIdx = ((page % count) + count) % count;
    const diff = targetIdx - currentIdx;
    setPage(([p]) => [p + diff, diff >= 0 ? 1 : -1]);
  }, [page, count]);

  const getGoogleDriveEmbedUrl = (url) => {
    if (!url) return null;
    if (url.includes("/preview")) return url;
    let fileId = "";
    if (url.includes("id=")) {
      const parts = url.split("id=");
      fileId = parts[1]?.split("&")[0];
    } else if (url.includes("/file/d/")) {
      const parts = url.split("/file/d/");
      fileId = parts[1]?.split("/")[0];
    }
    return fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
  };

  const isVideo = media[idx].type === "video";
  const driveEmbedUrl = isVideo ? getGoogleDriveEmbedUrl(media[idx].url) : null;

  return (
    <>
      {/* ── Main viewer ───────────────────────── */}
      <div className="relative w-full mb-4 overflow-hidden bg-[#F5F5F5] group">
        {/* Slide counter top-right */}
        <div className="absolute top-4 right-4 z-20 font-mono text-[10px] tracking-widest bg-white/90 px-3 py-1.5 leading-none">
          {String(idx + 1).padStart(2, "0")} — {String(count).padStart(2, "0")}
        </div>

        {/* Slide area */}
        <div className="relative w-full" style={{ minHeight: 280 }}>
          <AnimatePresence initial={false} custom={direction} mode="sync">
            <motion.div
              key={page}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, { offset, velocity }) => {
                const swipe = Math.abs(offset.x) * velocity.x;
                if (swipe < -5000) paginate(1);
                else if (swipe > 5000) paginate(-1);
              }}
              className="w-full flex items-center justify-center py-6 px-4 md:px-8"
            >
              {isVideo ? (
                driveEmbedUrl ? (
                  <iframe
                    src={driveEmbedUrl}
                    className="w-full aspect-video max-h-[80vh] max-w-4xl border-0"
                    allow="autoplay; fullscreen"
                    loading="lazy"
                  />
                ) : (
                  <video
                    src={media[idx].url}
                    autoPlay muted loop playsInline
                    className="w-full max-h-[80vh] object-contain"
                  />
                )
              ) : (
                <img
                  src={media[idx].url}
                  alt={`Slide ${idx + 1}`}
                  data-cursor="image"
                  onClick={() => setLightboxOpen(true)}
                  className="w-full max-h-[80vh] object-contain cursor-none"
                  draggable={false}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Bottom-right navigation ──────────── */}
        <div className="flex items-center justify-end gap-0 p-4 border-t border-black/10">
          <button
            onClick={() => paginate(-1)}
            className="font-mono text-[10px] tracking-widest uppercase px-4 py-2 border border-black/20 hover:bg-black hover:text-white transition-colors"
          >
            ← PREV
          </button>
          <button
            onClick={() => paginate(1)}
            className="font-mono text-[10px] tracking-widest uppercase px-4 py-2 border border-black/20 border-l-0 hover:bg-black hover:text-white transition-colors"
          >
            NEXT →
          </button>
        </div>
      </div>

      {/* ── Thumbnail contact strip ───────────── */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-16 no-scrollbar">
        {media.map((item, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className="relative flex-shrink-0 w-16 h-10 md:w-20 md:h-13 overflow-hidden bg-gray-100 border border-transparent hover:border-black transition-colors"
          >
            {item.type === "video" ? (
              <div className="w-full h-full flex items-center justify-center bg-black">
                <span className="font-mono text-[8px] text-white">▶</span>
              </div>
            ) : (
              <img src={item.url} alt="" className="w-full h-full object-cover" draggable={false} />
            )}
            {i === idx && (
              <motion.span
                layoutId="thumb-indicator"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-black"
                transition={{ type: "spring", stiffness: 350, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* ── Lightbox ──────────────────────────── */}
      <AnimatePresence>
        {lightboxOpen && !isVideo && (
          <motion.div
            variants={lightboxVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-[9000] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              className="absolute top-5 right-5 text-white/60 hover:text-white transition-colors"
              onClick={() => setLightboxOpen(false)}
            >
              <X size={28} strokeWidth={1} />
            </button>
            <motion.img
              src={media[idx].url}
              alt=""
              className="max-w-full max-h-[92vh] object-contain"
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            />
            {/* Lightbox nav */}
            <button
              className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-xs text-white/40 hover:text-white px-3 py-2 border border-white/20 hover:border-white transition-colors"
              onClick={(e) => { e.stopPropagation(); paginate(-1); }}
            >
              ← PREV
            </button>
            <button
              className="absolute right-4 top-1/2 -translate-y-1/2 font-mono text-xs text-white/40 hover:text-white px-3 py-2 border border-white/20 hover:border-white transition-colors"
              onClick={(e) => { e.stopPropagation(); paginate(1); }}
            >
              NEXT →
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
