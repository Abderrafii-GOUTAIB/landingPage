import { CHAPTERS } from "@/lib/constants";
import type { StrapiChapter } from "@/lib/strapi-types";

interface ChaptersProps {
  data?: StrapiChapter[] | null;
}

export default function Chapters({ data }: Readonly<ChaptersProps>) {
  const chapters =
    data && data.length > 0
      ? data.map((c) => ({ num: c.num, title: c.titleFr, subtitle: c.subtitleAr, desc: c.descAr }))
      : CHAPTERS.map((c) => ({ num: c.num, title: c.title, subtitle: c.subtitle, desc: c.desc }));

  return (
    <section id="chapters" className="bg-white py-12 px-4 sm:px-6">
      <div className="max-w-3xl md:max-w-5xl mx-auto">
        {chapters.map((chapter, i) => (
          <div
            key={chapter.num}
            className={`flex gap-4 sm:gap-6 py-8 ${i < chapters.length - 1 ? "border-b border-gray-100" : ""}`}
          >
            <span className="text-brand-pink-mid font-bold text-[28px] leading-none w-10 shrink-0 text-center pt-1">
              {chapter.num}
            </span>
            <div className="flex-1">
              <h3 className="font-bold text-brand-ink text-[18px] mb-1">{chapter.title}</h3>
              <p className="text-brand-rose font-medium text-[14px] mb-2">{chapter.subtitle}</p>
              <p className="text-brand-ink-2 text-[14px] leading-relaxed">{chapter.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
