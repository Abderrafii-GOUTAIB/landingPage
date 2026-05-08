const PHOTOS = [
  { id: 1, label: "Liomet", url: "/magazine/liomet.jpg" },
  { id: 2, label: "Pixie Green", url: "/magazine/pixie-green.jpg" },
  { id: 3, label: "La Gray", url: "/magazine/la-gray.jpg" },
  { id: 4, label: "Morengo", url: "/magazine/morengo.jpg" },
  { id: 5, label: "Spanish Gray", url: "/magazine/spanish-gray.jpg" },
  { id: 6, label: "Candy Brown", url: "/magazine/candy-brown.jpg" },
  { id: 7, label: "Diva Green", url: "/magazine/diva-green.jpg" },
  { id: 8, label: "Nutella", url: "/magazine/nutella.jpg" },
  { id: 9, label: "Lemon", url: "/magazine/lemon.jpg" },
  { id: 10, label: "Pale Gray", url: "/magazine/pale-gray.jpg" },
  { id: 11, label: "Pixie Bleu", url: "/magazine/pixie-bleu.jpg" },
];

export default function Magazine() {
  return (
    <section className="bg-white py-10 px-4 sm:px-6">
      <div className="max-w-3xl md:max-w-5xl mx-auto">
        <h2 className="font-bold text-brand-ink text-[clamp(20px,4vw,28px)] text-center mb-6">
          رؤية أوضح تبدأ باختيار العدسة المناسبة
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {PHOTOS.map((photo) => (
            <div key={photo.id} className="flex flex-col items-center gap-2">
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.label}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-brand-ink text-[12px] font-medium text-center leading-tight">
                {photo.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
