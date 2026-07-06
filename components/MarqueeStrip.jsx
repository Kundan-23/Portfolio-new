export default function MarqueeStrip({ items, speed = 18 }) {
  const text = items.join("  ·  ");
  return (
    <div className="overflow-hidden w-full whitespace-nowrap">
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        {/* Duplicate for seamless loop */}
        {[text, text].map((t, i) => (
          <span
            key={i}
            className="inline-block font-mono text-[10px] tracking-widest uppercase text-gray-400 pr-8"
            aria-hidden={i === 1}
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
