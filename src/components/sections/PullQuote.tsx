const IMAGE_URL = "/pullquote.png";

export default function PullQuote() {
  return (
    <section className="bg-white py-12 px-4 sm:px-6">
      <div className="max-w-3xl md:max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_1.6fr_1fr] gap-8 md:gap-10 items-center">
        {/* Title — left col on desktop, top on mobile */}
        <div className="text-center order-1">
          <blockquote className="font-bold text-[18px] md:text-[20px] lg:text-[22px] text-brand-ink leading-snug md:line-clamp-2">
            تحت ضوء الشمس، تتوهج عينيكِ بجاذبية لا تُنسى
          </blockquote>
        </div>

        {/* Image — center col */}
        <div className="order-2">
          <div className="rounded-2xl overflow-hidden aspect-square w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={IMAGE_URL}
              alt="عدسات Liomet"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Body — right col on desktop, bottom on mobile */}
        <div className="text-center order-3">
          <p className="text-brand-ink-2 text-[13px] md:text-[14px] leading-relaxed md:line-clamp-3">
            تحت أشعة الشمس، تصبح عينيكِ أكثر إشراقاً وجاذبية. عدساتنا تحمي عينيكِ وتبرز لونها الطبيعي، بينما تمنحكِ الراحة والثقة للاستمتاع بالبحر والشمس دون قلق.
          </p>
        </div>
      </div>
    </section>
  );
}
