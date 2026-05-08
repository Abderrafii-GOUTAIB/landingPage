import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiMagazinePhoto } from "@/lib/strapi-types";

interface MagazineProps {
  data?: StrapiMagazinePhoto[] | null;
}

const FALLBACK: StrapiMagazinePhoto[] = [
  {
    id: 1,
    documentId: "a",
    label: "Liomet",
    image: { url: "/magazine/liomet.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 0,
  },
  {
    id: 2,
    documentId: "b",
    label: "Pixie Green",
    image: { url: "/magazine/pixie-green.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 1,
  },
  {
    id: 3,
    documentId: "c",
    label: "La Gray",
    image: { url: "/magazine/la-gray.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 2,
  },
  {
    id: 4,
    documentId: "d",
    label: "Morengo",
    image: { url: "/magazine/morengo.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 3,
  },
  {
    id: 5,
    documentId: "e",
    label: "Spanish Gray",
    image: { url: "/magazine/spanish-gray.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 4,
  },
  {
    id: 6,
    documentId: "f",
    label: "Candy Brown",
    image: { url: "/magazine/candy-brown.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 5,
  },
  {
    id: 7,
    documentId: "g",
    label: "Diva Green",
    image: { url: "/magazine/diva-green.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 6,
  },
  {
    id: 8,
    documentId: "h",
    label: "Nutella",
    image: { url: "/magazine/nutella.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 7,
  },
  {
    id: 10,
    documentId: "j",
    label: "Lemon",
    image: { url: "/magazine/lemon.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 9,
  },
  {
    id: 11,
    documentId: "k",
    label: "Pale Gray",
    image: { url: "/magazine/pale-gray.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 10,
  },
  {
    id: 9,
    documentId: "i",
    label: "Pixie Bleu",
    image: { url: "/magazine/pixie-bleu.jpg" } as never,
    tall: false,
    darkText: true,
    sortOrder: 8,
  },
];

export default function Magazine({ data }: Readonly<MagazineProps>) {
  const photos = data && data.length > 0 ? data : FALLBACK;

  return (
    <section className="bg-white py-10 px-4 sm:px-6">
      <div className="max-w-3xl md:max-w-5xl mx-auto">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-6">
          رؤية أوضح تبدأ باختيار العدسة المناسبة
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {photos.map((photo) => {
            const raw = photo.image?.url ?? "";
            const imgUrl = raw.startsWith("/magazine/")
              ? raw
              : strapiMediaUrl(raw);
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
                  {/* <div className="absolute bottom-2 left-1/2 -transla
                  te-x-1/2 w-5 h-5 rounded-full border-2 border-white bg-white/80 shadow" /> */}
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
