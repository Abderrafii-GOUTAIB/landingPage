import RevealWrapper from "@/components/ui/RevealWrapper";

export default function PullQuote() {
  return (
    <section id="story" className="relative py-35 text-center bg-brand-bg overflow-hidden">
      {/* Decorative opening quote */}
      <span
        aria-hidden="true"
        className="absolute top-10 left-1/2 -translate-x-1/2 font-serif italic text-[200px] text-brand-pink-mid leading-none opacity-60 select-none pointer-events-none"
      >
        "
      </span>

      <div className="max-w-7xl mx-auto px-8 sm:px-5 relative z-10">
        <RevealWrapper>
          <blockquote className="font-serif italic font-light text-[clamp(28px,4.5vw,56px)] leading-[1.2] mx-auto max-w-[22ch] text-brand-ink m-0">
            العيون تقول ما تعجز الكلمات عن قوله.
          </blockquote>
        </RevealWrapper>

        <RevealWrapper delay={0.08}>
          <cite className="block mt-8 font-mono text-[11px] tracking-[0.24em] text-brand-ink-3 not-italic uppercase">
            — لوميير · عالم العدسات
          </cite>
        </RevealWrapper>
      </div>
    </section>
  );
}
