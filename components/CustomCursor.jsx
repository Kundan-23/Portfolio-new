"use client";

import { useEffect, useState, useRef } from "react";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: -200, y: -200 });
  const [ring, setRing] = useState({ x: -200, y: -200 });
  const [state, setState] = useState("default"); // default | link | image
  const [visible, setVisible] = useState(false);
  const ringRef = useRef({ x: -200, y: -200 });
  const rafRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Don't run on touch-only devices
    if (window.matchMedia("(hover: none)").matches) return;

    // Smooth ring interpolation via RAF
    const lerpFactor = 0.12;
    const tick = () => {
      ringRef.current = {
        x: ringRef.current.x + (pos.x - ringRef.current.x) * lerpFactor,
        y: ringRef.current.y + (pos.y - ringRef.current.y) * lerpFactor,
      };
      setRing({ ...ringRef.current });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [mounted, pos]);

  useEffect(() => {
    if (!mounted) return;
    if (window.matchMedia("(hover: none)").matches) return;

    const onMove = (e) => {
      const x = e.clientX;
      const y = e.clientY;
      setPos({ x, y });
      setVisible(true);

      try {
        const el = document.elementFromPoint(x, y);
        if (!el) { setState("default"); return; }
        if (el.closest("img, video, [data-cursor='image']")) setState("image");
        else if (el.closest("a, button, [role='button'], [data-cursor='link']")) setState("link");
        else setState("default");
      } catch {
        setState("default");
      }
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
    };
  }, [mounted]);

  if (!mounted) return null;
  if (typeof window !== "undefined" && window.matchMedia("(hover: none)").matches) return null;

  const isLink = state === "link";
  const isImage = state === "image";

  return (
    <>
      {/* Dot — snaps to cursor instantly */}
      <div
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 99999,
          top: 0,
          left: 0,
          width: isImage ? 0 : 7,
          height: isImage ? 0 : 7,
          borderRadius: "50%",
          background: "#000",
          transform: `translate(${pos.x - 3.5}px, ${pos.y - 3.5}px)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.15s, width 0.2s, height 0.2s",
          mixBlendMode: "normal",
        }}
      />

      {/* Ring — lerps behind with RAF */}
      <div
        style={{
          position: "fixed",
          pointerEvents: "none",
          zIndex: 99998,
          top: 0,
          left: 0,
          width: isLink ? 56 : isImage ? 56 : 38,
          height: isLink ? 14 : isImage ? 56 : 38,
          borderRadius: isLink ? 4 : "50%",
          border: `1px solid ${isImage ? "rgba(255,255,255,0.5)" : "#000"}`,
          background: isImage ? "rgba(255,255,255,0.1)" : "transparent",
          transform: `translate(${ring.x - (isLink ? 28 : isImage ? 28 : 19)}px, ${ring.y - (isLink ? 7 : isImage ? 28 : 19)}px)`,
          opacity: visible ? 1 : 0,
          transition: "opacity 0.15s, width 0.3s, height 0.3s, border-radius 0.3s, border-color 0.2s",
          mixBlendMode: isImage ? "difference" : "normal",
          willChange: "transform",
        }}
      />
    </>
  );
}
