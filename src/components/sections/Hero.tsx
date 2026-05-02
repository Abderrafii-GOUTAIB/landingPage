"use client";

import { useState, useCallback } from "react";
import RevealWrapper from "@/components/ui/RevealWrapper";
import { HERO_META_ITEMS } from "@/lib/constants";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiHero } from "@/lib/strapi-types";
import { motion, AnimatePresence } from "framer-motion";

interface HeroProps {
  data?: StrapiHero | null;
}

const PLACEHOLDER_SLIDES = [
  "linear-gradient(160deg,#fbe5e7 0%,#f4b9bd 60%,#e89aa0 100%)",
  "linear-gradient(160deg,#f4d4c0 0%,#e8a98c 60%,#d8896a 100%)",
];

export default function Hero({ data }: Readonly<HeroProps>) {
  const eyebrow = data?.eyebrow ?? "Édition 01 · Nouveau";
  const titleFrItalic = data?.titleFrItalic ?? "lumière";
  const titleAr = data?.titleAr ?? "تميّزي بنظرة عيونها الرقي والأناقة";
  const lede =
    data?.lede ??
    "مجموعة عناية مصنّعة بدقة عالية — تركيبة فاعلة، نتائج مرئية، وثقة تدوم طوال اليوم.";
  const ctaPrimary = data?.ctaPrimaryLabel ?? "اطلبي الآن";
  const ctaSecondary = data?.ctaSecondaryLabel ?? "القصة الكاملة";
  const ratingValue = data?.ratingValue ?? 4.9;
  const ratingCount = data?.ratingCount ?? 2400;
  const customersCount = data?.customersCount ?? "+12,000";

  const titleImageUrl = data?.titleImage
    ? strapiMediaUrl(data.titleImage.url)
    : null;
  const titleImageAlt = data?.titleImage?.alternativeText ?? "";
  const videoUrls = [data?.video1, data?.video2]
    .filter(Boolean)
    .map((v) => strapiMediaUrl(v!.url));
  const count = Math.max(videoUrls.length, 1);

  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  const goTo = useCallback(
    (next: number, dir: 1 | -1) => {
      setDirection(dir);
      setIndex(((next % count) + count) % count);
    },
    [count],
  );

  const advance = useCallback(() => goTo(index + 1, 1), [goTo, index]);

  function handlePrev() { goTo(index - 1, -1); }
  function handleNext() { goTo(index + 1,  1); }

  const currentUrl = videoUrls[index] ?? "";

  return (
    <header className="relative bg-brand-ink overflow-hidden">
      {/* ── Full-bleed slider ── */}
      <div className="relative w-full h-[92vh] min-h-[560px] max-h-[900px]">
        {/* Slides */}
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={index}
            custom={direction}
            variants={{
              enter: (d: number) => ({
                x: d > 0 ? "100%" : "-100%",
                opacity: 0.6,
              }),
              center: { x: "0%", opacity: 1 },
              exit: (d: number) => ({ x: d > 0 ? "-60%" : "60%", opacity: 0 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.7, ease: [0.32, 0.72, 0, 1] }}
            className="absolute inset-0"
          >
            {currentUrl ? (
              <video
                key={currentUrl}
                autoPlay
                muted
                playsInline
                loop={count <= 1}
                onEnded={count > 1 ? advance : undefined}
                src={currentUrl}
                className="w-full h-full object-cover object-top"
              >
                <track kind="captions" />
              </video>
            ) : (
              <div
                className="w-full h-full"
                style={{
                  background:
                    PLACEHOLDER_SLIDES[index % PLACEHOLDER_SLIDES.length],
                }}
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Gradient overlay — bottom-heavy for text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(20,14,20,.88) 0%, rgba(20,14,20,.4) 45%, rgba(20,14,20,.1) 100%)",
          }}
        />

        {/* Side gradient accents */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(30% 40% at 0% 100%, rgba(244,185,189,.18), transparent 70%), radial-gradient(20% 30% at 100% 0%, rgba(217,122,130,.12), transparent 70%)",
          }}
        />

        {/* ── Text overlay ── */}
        <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-12 pb-20 md:pb-24 max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.32, 0.72, 0, 1] }}
            >
              <p className="font-mono text-[11px] tracking-[0.26em] text-brand-pink-mid uppercase mb-4">
                ◆ {eyebrow}
              </p>

              <h1 className="font-serif font-light text-white text-[clamp(44px,7vw,96px)] leading-[.93] tracking-[-0.02em] m-0 mb-5">
                {titleImageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={titleImageUrl}
                    alt={titleImageAlt}
                    className="inline-block h-8 sm:h-11 md:h-14 lg:h-16 w-auto align-middle brightness-0 invert"
                  />
                ) : (
                  <em className="italic text-brand-pink-mid font-normal">
                    {titleFrItalic}
                  </em>
                )}
                <br />
                <span className="block font-sans font-bold text-[clamp(18px,2.2vw,28px)] text-white/80 mt-3 tracking-normal leading-[1.45]">
                  {titleAr}
                </span>
              </h1>

              <p className="text-white/65 text-[15px] max-w-[42ch] mb-8 leading-[1.7]">
                {lede}
              </p>

              <div className="flex items-center gap-3.5 flex-wrap">
                <a
                  href="#order"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-white text-brand-ink text-[13px] tracking-widest uppercase font-semibold transition-all duration-200 hover:bg-brand-rose hover:text-white hover:-translate-y-px"
                >
                  {ctaPrimary}
                  <span className="inline-block [transform:scaleX(-1)]">→</span>
                </a>
                <a
                  href="#chapters"
                  className="inline-flex items-center gap-3 px-7 py-4 rounded-full bg-transparent text-white text-[13px] tracking-widest uppercase font-semibold border border-white/40 transition-all duration-200 hover:bg-white/10 hover:border-white"
                >
                  {ctaSecondary}
                  <span className="inline-block [transform:scaleX(-1)]">→</span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Floating card — rating (top-left) ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.6,
            duration: 0.7,
            ease: [0.16, 0.84, 0.32, 1],
          }}
          className="absolute top-8 left-8 sm:left-12 z-30 bg-white/95 backdrop-blur-sm rounded-[14px] px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] border border-white/60 flex flex-col gap-0.5"
        >
          <span className="text-brand-accent tracking-[3px] text-sm">
            ★★★★★
          </span>
          <b className="font-serif text-[20px] font-medium">
            {ratingValue} / 5
          </b>
          <span className="text-[10px] text-brand-ink-3 tracking-[0.08em] uppercase">
            {ratingCount.toLocaleString()}+ تقييم
          </span>
        </motion.div>

        {/* ── Floating card — shoppers (top-right) ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.72,
            duration: 0.7,
            ease: [0.16, 0.84, 0.32, 1],
          }}
          className="absolute top-8 right-8 sm:right-12 z-30 bg-white/95 backdrop-blur-sm rounded-[14px] px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.4)] border border-white/60 flex items-center gap-3"
        >
          <div className="flex">
            {(
              ["#f0d4c0 #d8a98c", "#fbe5e7 #f4b9bd", "#f4b9bd #e89aa0"] as const
            ).map((g, i) => (
              <div
                key={g}
                className="w-7 h-7 rounded-full border-2 border-white"
                style={{
                  background: `linear-gradient(135deg,${g.split(" ")[0]},${g.split(" ")[1]})`,
                  marginInlineStart: i === 0 ? 0 : "-8px",
                }}
              />
            ))}
          </div>
          <div>
            <b className="block text-sm">{customersCount} زبونة</b>
            <span className="text-[11px] text-brand-ink-3">سعيدة بنتائجنا</span>
          </div>
        </motion.div>

        {/* ── Prev / Next arrows ── */}
        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="previous video"
              onClick={handlePrev}
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 grid place-items-center text-white transition-all duration-200 hover:bg-white/30 hover:scale-105"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="next video"
              onClick={handleNext}
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 grid place-items-center text-white transition-all duration-200 hover:bg-white/30 hover:scale-105"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}

        {/* ── Progress dots ── */}
        {count > 1 && (
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2">
            {videoUrls.map((url, i) => (
              <button
                key={url}
                type="button"
                aria-label={`go to video ${i + 1}`}
                onClick={() => goTo(i, i > index ? 1 : -1)}
                className="relative h-[3px] rounded-full overflow-hidden bg-white/30 transition-all duration-300"
                style={{ width: i === index ? 40 : 16 }}
              />
            ))}
          </div>
        )}

        {/* ── Slide counter ── */}
        {count > 1 && (
          <div className="absolute bottom-7 right-8 sm:right-12 z-30 font-mono text-[11px] tracking-[0.18em] text-white/50">
            {String(index + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </div>
        )}
      </div>

      {/* ── Meta band ── */}
      <RevealWrapper className="bg-brand-bg border-b border-brand-line">
        <div className="max-w-7xl mx-auto px-8 sm:px-12 py-5 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6">
          {HERO_META_ITEMS.map((item) => (
            <div key={item.label} className="flex flex-col gap-1">
              <b className="font-serif text-[26px] font-medium text-brand-ink">
                {item.value}
              </b>
              <span className="text-xs tracking-[0.12em] uppercase text-brand-ink-3">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </RevealWrapper>
    </header>
  );
}
