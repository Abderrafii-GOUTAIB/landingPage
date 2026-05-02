import type { StrapiSiteSetting } from "@/lib/strapi-types";

interface TopBarProps {
  data?: StrapiSiteSetting | null;
}

export default function TopBar({ data }: Readonly<TopBarProps>) {
  const topbarText = data?.topbarText ?? "توصيل مجاني فوق";
  // const edition = data?.topbarEdition ?? "Édition Limitée 01";

  return (
    <div className="bg-brand-pink-bar text-brand-ink text-center py-2.75 px-4 text-xs tracking-[0.08em] uppercase font-medium">
      <span>Maison Lumière</span>
      <span className="mx-3 opacity-55">·</span>
      <span>{topbarText}</span>
      {/* <span className="mx-3 opacity-55">·</span>
      <span>{edition}</span> */}
    </div>
  );
}
