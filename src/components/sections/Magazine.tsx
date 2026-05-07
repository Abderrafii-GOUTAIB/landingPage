import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiMagazinePhoto } from "@/lib/strapi-types";

interface MagazineProps {
  data?: StrapiMagazinePhoto[] | null;
}

const FALLBACK: StrapiMagazinePhoto[] = [
  { id: 1, documentId: "a", label: "Spanish Gray · رمادي",   image: { url: "/uploads/Exotic_Gray_fc0911979d.jpg" } as never,      tall: false, darkText: true, sortOrder: 0 },
  { id: 2, documentId: "b", label: "Candy Brown · بني",      image: { url: "/uploads/Candy_Brown_d8bfd5f4cb.jpg" } as never,      tall: false, darkText: true, sortOrder: 1 },
  { id: 3, documentId: "c", label: "Honey · عسلي",           image: { url: "/uploads/Honey_Lens_bb3af0959d.jpg" } as never,       tall: false, darkText: true, sortOrder: 2 },
  { id: 4, documentId: "d", label: "Hazel · بندقي",          image: { url: "/uploads/Canary_Hazel_3934b99a70.jpg" } as never,     tall: false, darkText: true, sortOrder: 3 },
  { id: 5, documentId: "e", label: "Solitaire · أزرق",       image: { url: "/uploads/Solitaire_Lens_4f10dde6d4.jpg" } as never,   tall: false, darkText: true, sortOrder: 4 },
  { id: 6, documentId: "f", label: "Chopard · أخضر",         image: { url: "/uploads/Chopard_Lens_12b602141c.jpg" } as never,     tall: false, darkText: true, sortOrder: 5 },
];

export default function Magazine({ data }: Readonly<MagazineProps>) {
  const photos = data && data.length > 0 ? data : FALLBACK;

  return (
    <section className="bg-white py-10 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-6">
          رؤية أوضح تبدأ باختيار العدسة المناسبة
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {photos.map((photo) => {
            const imgUrl = photo.image ? strapiMediaUrl(photo.image.url) : "";
            return (
              <div key={photo.id} className="flex flex-col items-center gap-2">
                <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100 relative">
                  {imgUrl ? (
                    /* eslint-disable-next-line @next/next/no-img-element */
                    <img
                      src={imgUrl}
                      alt={photo.label}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-brand-pink-soft" />
                  )}
                  {/* Color indicator dot */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full border-2 border-white bg-white/80 shadow" />
                </div>
                <span className="text-brand-ink text-[12px] font-medium text-center leading-tight">
                  {photo.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
