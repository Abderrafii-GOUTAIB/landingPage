import type { StrapiSiteSetting } from "@/lib/strapi-types";

interface TopBarProps {
  data?: StrapiSiteSetting | null;
}

export default function TopBar({ data }: Readonly<TopBarProps>) {
  const topbarText = data?.topbarText ?? "مرحبا بك في عالم Liomet";

  return (
    <div className="bg-brand-pink-bar text-brand-ink text-center py-2.5 px-4 text-[13px] font-medium">
      {topbarText}
    </div>
  );
}
