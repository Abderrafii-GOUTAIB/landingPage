import RevealWrapper from "@/components/ui/RevealWrapper";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiMagazinePhoto } from "@/lib/strapi-types";

interface MagazineProps {
  data?: StrapiMagazinePhoto[] | null;
}

const FALLBACK: StrapiMagazinePhoto[] = [
  {
    id: 1, documentId: "a", label: "PORTRAIT · Soft daylight",
    image: null, tall: true, darkText: true, sortOrder: 0,
  },
  {
    id: 2, documentId: "b", label: "EDITORIAL · Evening look",
    image: null, tall: false, darkText: false, sortOrder: 1,
  },
  {
    id: 3, documentId: "c", label: "PRODUCT · 1:1 detail",
    image: null, tall: false, darkText: true, sortOrder: 2,
  },
  {
    id: 4, documentId: "d", label: "TEXTURE · Macro",
    image: null, tall: false, darkText: true, sortOrder: 3,
  },
];

const PLACEHOLDER_BG = [
  "radial-gradient(45% 40% at 50% 45%, #f0d4c0 0 40%, transparent 42%), linear-gradient(160deg, #fbe5e7, #f4b9bd)",
  "radial-gradient(60% 70% at 60% 50%, #d8a98c 0 50%, transparent 52%), linear-gradient(160deg, #2a1818, #5a3838)",
  "radial-gradient(45% 35% at 30% 50%, #f0d4c0 0 40%, transparent 42%), linear-gradient(135deg, #fbe5e7, #fff)",
  "radial-gradient(50% 60% at 50% 60%, #f4b9bd 0 50%, transparent 52%), linear-gradient(180deg, #fff, #fbe5e7)",
];

export default function Magazine({ data }: Readonly<MagazineProps>) {
  const photos = data && data.length > 0 ? data : FALLBACK;

  return (
    <section className="py-20 md:py-36 bg-brand-bg-cream">
      <div className="max-w-7xl mx-auto px-8 sm:px-5">
        {/*
          CSS Grid: 3 columns on desktop, photo[0] spans 2 rows (tall).
          Grid required — flex cannot express row-spanning.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:aspect-[3/2.2]">
          {photos.map((photo, i) => {
            const imgUrl = photo.image ? strapiMediaUrl(photo.image.url) : "";
            const textClass = photo.darkText ? "text-brand-ink" : "text-white";
            const shadowClass = photo.darkText ? "" : "[text-shadow:0_2px_12px_rgba(0,0,0,0.5)]";

            return (
              <RevealWrapper
                key={photo.id}
                delay={i * 0.1}
                className={`relative rounded-[14px] overflow-hidden bg-brand-pink-soft min-h-60 ${photo.tall ? "sm:row-span-2" : ""}`}
              >
                {imgUrl ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img src={imgUrl} alt={photo.label} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{ background: PLACEHOLDER_BG[i % PLACEHOLDER_BG.length] }}
                  />
                )}

                {/* Index */}
                <span className={`absolute top-4 left-4.5 font-serif italic text-[28px] leading-none ${textClass} ${shadowClass}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Label pill */}
                <span className="absolute bottom-4 left-4 right-4">
                  <span className={`inline-flex items-center px-4 py-2.5 rounded-xl text-[13px] font-sans font-medium tracking-wide backdrop-blur-md border ${
                    photo.darkText
                      ? "bg-white/65 border-white/80 text-brand-ink"
                      : "bg-black/35 border-white/15 text-white"
                  }`}>
                    {photo.label}
                  </span>
                </span>
              </RevealWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
