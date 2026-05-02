import RevealWrapper from "@/components/ui/RevealWrapper";
import { CHAPTERS } from "@/lib/constants";
import type { StrapiChapter } from "@/lib/strapi-types";

interface ChaptersProps {
  data?: StrapiChapter[] | null;
}

export default function Chapters({ data }: Readonly<ChaptersProps>) {
  const chapters =
    data && data.length > 0
      ? data.map((c) => ({
          num: c.num,
          title: c.titleFr,
          subtitle: c.subtitleAr,
          desc: c.descAr,
        }))
      : CHAPTERS.map((c) => ({
          num: c.num,
          title: c.title,
          subtitle: c.subtitle,
          desc: c.desc,
        }));

  return (
    <section id="chapters" className="py-36 bg-brand-bg-cream">
      <div className="max-w-7xl mx-auto px-8 sm:px-5">

        {/* Header — 2-col desktop, stacked mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-15 mb-14 md:mb-20 items-end">
          <div>
            <RevealWrapper>
              <p className="font-mono text-[11px] tracking-[0.24em] text-brand-rose uppercase mb-3">
                ◆ الفصول
              </p>
            </RevealWrapper>
            <RevealWrapper delay={0.08}>
              <h2 className="font-serif font-light text-[clamp(40px,6vw,76px)] leading-none tracking-[-0.015em] mt-3 m-0">
                عيونك تستحق<br />
                <em className="italic text-brand-rose">الأفضل.</em>
              </h2>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={0.18}>
            <p className="text-brand-ink-2 text-[16.5px] leading-[1.75] max-w-[46ch] m-0">
              ثلاثة معايير. ثلاثة التزامات. كل عدسة صُنعت لتمنحكِ راحةً حقيقية، لونًا طبيعيًا، وأمانًا لا تهاون فيه — لأن عيونك تستحق أكثر من مجرد وعود.
            </p>
          </RevealWrapper>
        </div>

        {/* Chapter rows — flex column, each row uses grid for alignment */}
        <div className="flex flex-col">
          {chapters.map((chapter, i) => (
            <RevealWrapper
              key={chapter.num}
              delay={i * 0.1}
              className="group grid grid-cols-[60px_1fr] md:grid-cols-[100px_1fr_1.4fr] gap-6 md:gap-12 py-8 md:py-11 border-t border-brand-line last:border-b transition-[padding] duration-300 hover:ps-3 items-start"
            >
              <span className="font-serif text-5xl md:text-[56px] font-light text-brand-rose italic leading-none">
                {chapter.num}
              </span>
              <div>
                <h3 className="font-serif text-[clamp(24px,3vw,36px)] font-normal leading-[1.15] m-0">
                  {chapter.title}
                </h3>
                <p className="font-sans font-semibold text-lg text-brand-ink-2 mt-1.5">
                  {chapter.subtitle}
                </p>
              </div>
              <p className="col-start-2 md:col-start-auto text-brand-ink-2 text-[15px] leading-[1.7] m-0 max-w-[46ch]">
                {chapter.desc}
              </p>
            </RevealWrapper>
          ))}
        </div>

      </div>
    </section>
  );
}
