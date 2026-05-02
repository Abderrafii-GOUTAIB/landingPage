import { FOOTER_LINKS } from "@/lib/constants";
import type { StrapiSiteSetting } from "@/lib/strapi-types";
import Link from "next/link";

interface FooterProps {
  data?: StrapiSiteSetting | null;
}

export default function Footer({ data }: Readonly<FooterProps>) {
  const brandName = data?.brandName ?? "Lumière";
  const year = new Date().getFullYear();

  return (
    <footer className="pt-20 pb-9 bg-brand-bg border-t border-brand-line">
      <div className="max-w-7xl mx-auto px-8 sm:px-5">
        {/*
          Grid: brand col is 2× width, then 3 equal link columns.
          Explicit column spans give reliable cross-column alignment.
          Collapses to 2 cols on tablet, stacks on mobile.
        */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] gap-8 lg:gap-10 mb-12">
          <div>
            <Link
              href="/"
              className="font-serif font-medium text-4xl tracking-[0.2em] flex items-center gap-2.5 mb-3"
            >
              {brandName}
              <span className="w-2 h-2 rounded-full bg-brand-accent inline-block" />
            </Link>
            <p className="text-brand-ink-2 text-sm max-w-[36ch] m-0 mb-4">
              صُنعت بشغف، تُولد بحب. مجموعة عدسات تكشف عن جمالكِ الحقيقي.
            </p>
            <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand-ink-3">
              Liomet lenses · See Life Differently
            </span>
          </div>

          {Object.entries(FOOTER_LINKS).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-mono text-[11px] tracking-[0.2em] uppercase text-brand-ink-3 m-0 mb-4">
                {heading}
              </h4>
              <ul className="list-none p-0 m-0 flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      type="button"
                      className="text-brand-ink text-sm hover:text-brand-rose transition-colors bg-transparent border-none p-0 cursor-pointer font-sans"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex justify-between items-center border-t border-brand-line pt-6 text-brand-ink-3 text-xs flex-wrap gap-3">
          <span>© {year} Liomet lenses · جميع الحقوق محفوظة</span>
          <span>Conçu avec amour à Casablanca</span>
        </div>
      </div>
    </footer>
  );
}
