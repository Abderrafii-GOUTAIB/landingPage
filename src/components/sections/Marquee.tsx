const WORDS = ["élégance", "luminosité", "confiance", "tendresse", "sublime", "lumière"];

export default function Marquee() {
  const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

  return (
    <div
      aria-hidden="true"
      className="bg-brand-pink-bar text-brand-ink overflow-hidden py-2.5 border-t border-b border-brand-pink-mid/30"
    >
      <div className="marquee-inner flex items-center gap-10 whitespace-nowrap font-serif italic text-[clamp(16px,2.5vw,24px)] font-normal">
        {items.map((word, i) => (
          <span key={i} className="inline-flex items-center gap-10">
            {word}
            <span className="text-brand-rose not-italic text-sm">›</span>
          </span>
        ))}
      </div>
    </div>
  );
}
