const WORDS = [
  "élégance",
  "luminosité",
  "confiance",
  "tendresse",
  "sublime",
  "lumière",
];

export default function Marquee() {
  // Duplicate array so the seamless loop works: animate from 0 → -50%
  const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

  return (
    <div
      aria-hidden="true"
      className="bg-brand-ink text-white overflow-hidden py-[22px] border-t border-b border-brand-ink"
    >
      {/* marquee-inner drives the CSS animation defined in globals.css */}
      <div className="marquee-inner flex items-center gap-14 whitespace-nowrap font-serif italic text-[clamp(28px,4vw,48px)] font-normal">
        {items.map((word, i) => (
          <span key={i} className="inline-flex items-center gap-14">
            {word}
            <span className="text-brand-pink-mid not-italic">›</span>
          </span>
        ))}
      </div>
    </div>
  );
}
