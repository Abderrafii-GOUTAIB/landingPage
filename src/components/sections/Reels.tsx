"use client";

import { useRef } from "react";
import RevealWrapper from "@/components/ui/RevealWrapper";
import { REELS_DATA } from "@/lib/constants";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiReel } from "@/lib/strapi-types";

interface ReelsProps {
  data?: StrapiReel[] | null;
}

const PLACEHOLDER_FACES = [
  "radial-gradient(60% 50% at 50% 36%, #f0d4c0 0 40%, transparent 42%), radial-gradient(40% 30% at 50% 65%, #d8a98c 0 30%, transparent 32%), linear-gradient(180deg, #fbe5e7, #f4b9bd)",
  "radial-gradient(60% 50% at 50% 36%, #d8a98c 0 40%, transparent 42%), radial-gradient(40% 30% at 50% 65%, #f0d4c0 0 30%, transparent 32%), linear-gradient(180deg, #f4b9bd, #e89aa0)",
  "radial-gradient(60% 50% at 50% 36%, #f0d4c0 0 40%, transparent 42%), radial-gradient(40% 30% at 50% 65%, #d8a98c 0 30%, transparent 32%), linear-gradient(180deg, #fff, #fbe5e7)",
  "radial-gradient(60% 50% at 50% 36%, #f0d4c0 0 40%, transparent 42%), linear-gradient(180deg, #fbe5e7, #f4b9bd)",
  "radial-gradient(60% 50% at 50% 36%, #d8a98c 0 40%, transparent 42%), linear-gradient(180deg, #fbe5e7, #f4b9bd)",
  "radial-gradient(60% 50% at 50% 36%, #f0d4c0 0 40%, transparent 42%), linear-gradient(180deg, #f4b9bd, #e89aa0)",
];

export default function Reels({ data }: Readonly<ReelsProps>) {
  const railRef = useRef<HTMLDivElement>(null);

  const reels =
    data && data.length > 0
      ? data.map((r) => ({
          id: r.id,
          name: r.name,
          badge: r.badge,
          duration: r.duration,
          thumbUrl: r.thumbnail ? strapiMediaUrl(r.thumbnail.url) : "",
        }))
      : REELS_DATA.map((r) => ({ id: r.id, name: r.name, badge: r.badge, duration: r.duration, thumbUrl: "" }));

  function scrollRail(dir: -1 | 1) {
    railRef.current?.scrollBy({ left: dir * 300, behavior: "smooth" });
  }

  return (
    <section id="reels" className="py-25 bg-brand-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 sm:px-5">

        {/* Header — flex so arrows sit at the end naturally */}
        <div className="flex items-end justify-between mb-10 gap-6 flex-wrap">
          <div>
            <RevealWrapper>
              <p className="font-mono text-[11px] tracking-[0.24em] text-brand-rose uppercase mb-2">
                ◆ En vidéo · بالفيديو
              </p>
            </RevealWrapper>
            <RevealWrapper delay={0.08}>
              <h2 className="font-serif font-light text-[clamp(36px,5vw,60px)] leading-none m-0">
                شاهدي <em className="italic text-brand-rose">النتائج</em>
                <br />بعيونكِ.
              </h2>
            </RevealWrapper>
            <RevealWrapper delay={0.18}>
              <p className="text-brand-ink-2 mt-2 max-w-[46ch]">
                مقاطع حقيقية من زبوناتنا — قبل وبعد الاستخدام، شهادات، طريقة استخدام.
              </p>
            </RevealWrapper>
          </div>

          <RevealWrapper delay={0.18} className="flex gap-2.5">
            <ArrowButton onClick={() => scrollRail(-1)} direction="right" />
            <ArrowButton onClick={() => scrollRail(1)} direction="left" />
          </RevealWrapper>
        </div>

        {/* Scroll rail — flex overflow-x with snap */}
        <div ref={railRef} className="reels-rail flex gap-4.5 overflow-x-auto pb-2">
          {reels.map((reel, i) => (
            <RevealWrapper
              key={reel.id}
              delay={Math.min(i * 0.06, 0.38)}
              className="reel-snap flex-none w-70 sm:w-55 md:w-70 aspect-9/16 rounded-[18px] overflow-hidden relative cursor-pointer border border-brand-line-2 transition-transform duration-300 hover:-translate-y-1"
            >
              {reel.thumbUrl ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={reel.thumbUrl} alt={reel.name} className="absolute inset-0 w-full h-full object-cover" />
              ) : (
                <div className="absolute inset-0" style={{ background: PLACEHOLDER_FACES[i % PLACEHOLDER_FACES.length] }} />
              )}

              {/* Nose bridge detail on placeholder */}
              {!reel.thumbUrl && (
                <div className="absolute left-[32%] right-[32%] top-[43%] h-[5%] bg-black/65 rounded-full" />
              )}

              <span className="absolute top-3 right-3 bg-black/78 text-white font-mono text-[10px] px-2.5 py-1.25 rounded-full tracking-[0.14em] uppercase">
                {reel.badge}
              </span>

              <div className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-white/92 grid place-items-center">
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.25 h-3.25 text-brand-ink">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>

              <div className="absolute bottom-3 right-3 left-14 text-white">
                <b className="block text-sm font-bold mb-1">{reel.name}</b>
                <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-85">{reel.duration}</span>
              </div>
            </RevealWrapper>
          ))}
        </div>

      </div>
    </section>
  );
}

function ArrowButton({ onClick, direction }: Readonly<{ onClick: () => void; direction: "left" | "right" }>) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "prev" : "next"}
      className="w-12 h-12 rounded-full border border-brand-ink bg-transparent grid place-items-center cursor-pointer transition-all duration-200 hover:bg-brand-ink hover:text-white text-brand-ink"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4 h-4">
        {direction === "right" ? <path d="M9 6l6 6-6 6" /> : <path d="M15 6l-6 6 6 6" />}
      </svg>
    </button>
  );
}
