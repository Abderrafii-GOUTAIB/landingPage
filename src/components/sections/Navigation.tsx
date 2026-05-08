"use client";

import Image from "next/image";
import Link from "next/link";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiSiteSetting } from "@/lib/strapi-types";

interface NavigationProps {
  data?: StrapiSiteSetting | null;
}

export default function Navigation({ data }: Readonly<NavigationProps>) {
  const brandName = data?.brandName ?? "Liomet lenses";
  const logoUrl = data?.logo
    ? strapiMediaUrl(data.logo.url)
    : "/uploads/Liomet_Lenses_340ea0d783.avif";
  const logoAlt = data?.logo?.alternativeText ?? brandName;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-32 sm:h-36">
          {/* Left: search icon */}

          {/* Right: user + cart */}
          <div className="flex items-center gap-1">
            <a
              href="#order"
              aria-label="سلة التسوق"
              className="p-2 text-brand-ink-2 hover:text-brand-ink transition-colors relative"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
              >
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-brand-rose rounded-full text-white text-[8px] font-bold grid place-items-center">
                0
              </span>
            </a>
            <button
              type="button"
              aria-label="حساب"
              className="p-2 text-brand-ink-2 hover:text-brand-ink transition-colors"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                className="w-5 h-5"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
              </svg>
            </button>
          </div>
          {/* Center: logo */}
          <Link
            href="/"
            className="flex items-center mx-auto absolute left-1/2 -translate-x-1/2"
          >
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={logoAlt}
                width={320}
                height={120}
                className="h-40 sm:h-44 md:h-48 w-auto object-contain"
                priority
              />
            ) : (
              <span className="font-serif font-medium text-[22px] tracking-[0.2em]">
                {brandName}
              </span>
            )}
          </Link>

          <button
            type="button"
            aria-label="بحث"
            className="p-2 text-brand-ink-2 hover:text-brand-ink transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              className="w-5 h-5"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}
