import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiHero } from "@/lib/strapi-types";

interface HeroProps {
  data?: StrapiHero | null;
}

const DEFAULT_VIDEO1 = "/uploads/Liomet_Lenses_HD_1080p_7b1f74f215.mp4";
const DEFAULT_VIDEO2 = "/uploads/Liomet_Lenses_HD_1080p_1_2666caa8ed.mp4";

export default function Hero({ data }: Readonly<HeroProps>) {
  const video1Url = data?.video1 ? strapiMediaUrl(data.video1.url) : DEFAULT_VIDEO1;
  const video2Url = data?.video2 ? strapiMediaUrl(data.video2.url) : DEFAULT_VIDEO2;

  const lede = data?.lede ?? "جمالك الطبيعي ليس مجرد مظهر… بل هو انعكاس لثقتك، أناقتك، وروحك. مع عدساتنا، تصبح نظرتك أكثر عمقًا، أكثر جاذبية، وتروي قصة أناقتك الفريدة.";

  return (
    <div className="bg-white">
      {/* Intro paragraph */}
      <div className="px-4 sm:px-6 py-6 text-center max-w-2xl mx-auto">
        <p className="text-brand-ink text-[15px] sm:text-[16px] leading-loose">{lede}</p>
      </div>

      {/* Video 1 block */}
      <div className="px-4 sm:px-6 mb-6 md:py-8">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-3">
          تميزي بنظرة عنوانها الرقي
        </h2>
        <div className="w-full rounded-xl overflow-hidden max-w-3xl mx-auto h-[72vw] sm:h-[60vw] md:h-[80vh]">
          <video
            autoPlay
            muted
            playsInline
            loop
            src={video1Url}
            className="w-full h-full object-cover"
          >
            <track kind="captions" />
          </video>
        </div>
      </div>

      {/* Video 2 block */}
      <div className="px-4 sm:px-6 mb-6 md:py-8">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-3">
          جمالك الطبيعي بلمسة سحرية
        </h2>
        <div className="w-full rounded-xl overflow-hidden max-w-3xl mx-auto h-[72vw] sm:h-[60vw] md:h-[80vh]">
          <video
            autoPlay
            muted
            playsInline
            loop
            src={video2Url}
            className="w-full h-full object-cover"
          >
            <track kind="captions" />
          </video>
        </div>
      </div>
    </div>
  );
}
