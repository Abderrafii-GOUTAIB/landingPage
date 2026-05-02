"use client";

import Image from "next/image";
import { NAV_LINKS } from "@/lib/constants";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiSiteSetting } from "@/lib/strapi-types";
import Link from "next/link";

interface NavigationProps {
  data?: StrapiSiteSetting | null;
}

export default function Navigation({ data }: Readonly<NavigationProps>) {
  const brandName = data?.brandName ?? "Lumière";
  const logoUrl = data?.logo ? strapiMediaUrl(data.logo.url) : null;
  const logoAlt = data?.logo?.alternativeText ?? brandName;

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-line">
      <div className="max-w-7xl mx-auto px-8 sm:px-5">
        <div className="flex items-center justify-between h-19.5">
          {/* Left nav links — hidden on mobile */}
          <div className="hidden md:flex gap-7 text-[13px] text-brand-ink-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-brand-ink transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Brand — centered */}
          <Link href="/" className="flex items-center gap-2.5 mx-auto md:mx-0 md:absolute md:left-1/2 md:-translate-x-1/2">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt={logoAlt}
                width={320}
                height={120}
                className="h-12 sm:h-14 md:h-22 w-auto object-contain"
                priority
              />
            ) : (
              <>
                <span className="font-serif font-medium text-[30px] sm:text-[22px] tracking-[0.2em]">
                  {brandName}
                </span>
                <span className="w-2 h-2 rounded-full bg-brand-accent inline-block" />
              </>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

