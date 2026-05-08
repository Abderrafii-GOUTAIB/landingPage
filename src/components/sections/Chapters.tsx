import { CHAPTERS } from "@/lib/constants";

export default function Chapters() {
  return (
    <section id="chapters" className="bg-white py-12 px-4 sm:px-6">
      <div className="max-w-3xl md:max-w-5xl mx-auto">
        {CHAPTERS.map((chapter, i) => (
          <div
            key={chapter.num}
            className={`flex gap-4 sm:gap-6 py-8 ${i < CHAPTERS.length - 1 ? "border-b border-gray-100" : ""}`}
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
