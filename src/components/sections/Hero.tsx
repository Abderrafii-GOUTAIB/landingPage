const VIDEO1 = "/uploads/Liomet_Lenses_HD_1080p_7b1f74f215.mp4";
const VIDEO2 = "/uploads/Liomet_Lenses_HD_1080p_1_2666caa8ed.mp4";
const LEDE   = "جمالك الطبيعي ليس مجرد مظهر… بل هو انعكاس لثقتك، أناقتك، وروحك. مع عدساتنا، تصبح نظرتك أكثر عمقًا، أكثر جاذبية، وتروي قصة أناقتك الفريدة.";

export default function Hero() {
  return (
    <div className="bg-white">
      <div className="px-4 sm:px-6 py-6 text-center max-w-2xl mx-auto">
        <p className="text-brand-ink text-[15px] sm:text-[16px] leading-loose">{LEDE}</p>
      </div>

      <div className="px-4 sm:px-6 mb-6 md:py-8">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-3">
          تميزي بنظرة عنوانها الرقي
        </h2>
        <div className="w-full rounded-xl overflow-hidden max-w-3xl mx-auto h-[72vw] sm:h-[60vw] md:h-[80vh]">
          <video autoPlay muted playsInline loop src={VIDEO1} className="w-full h-full object-cover">
            <track kind="captions" />
          </video>
        </div>
      </div>

      <div className="px-4 sm:px-6 mb-6 md:py-8">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-3">
          جمالك الطبيعي بلمسة سحرية
        </h2>
        <div className="w-full rounded-xl overflow-hidden max-w-3xl mx-auto h-[72vw] sm:h-[60vw] md:h-[80vh]">
          <video autoPlay muted playsInline loop src={VIDEO2} className="w-full h-full object-cover">
            <track kind="captions" />
          </video>
        </div>
      </div>
    </div>
  );
}
