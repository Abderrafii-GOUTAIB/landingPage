"use client";

import { useEffect, useState } from "react";
import type { StrapiSiteSetting } from "@/lib/strapi-types";
import { WHATSAPP_NUMBER } from "@/lib/constants";

interface WhatsAppFloatProps {
  data?: StrapiSiteSetting | null;
}

export default function WhatsAppFloat({ data }: Readonly<WhatsAppFloatProps>) {
  const number = data?.whatsappNumber ?? WHATSAPP_NUMBER;
  const href = `https://wa.me/${number}`;
  const [orderVisible, setOrderVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById("order-buttons");
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setOrderVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (orderVisible) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      /* On mobile: sit above the sticky bar (h≈60px) + gap. On desktop: normal bottom-5 */
      className="wa-pulse fixed bottom-20 sm:bottom-5 left-5 z-50 w-15 h-15 rounded-full bg-brand-whatsapp text-white grid place-items-center shadow-lg"
    >
      <svg viewBox="0 0 32 32" fill="currentColor" className="w-7 h-7" aria-hidden="true">
        <path d="M16 2C8.268 2 2 8.268 2 16c0 2.428.638 4.706 1.751 6.683L2 30l7.497-1.721A13.937 13.937 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.55 11.55 0 0 1-5.89-1.613l-.422-.252-4.453 1.022 1.057-4.33-.276-.443A11.554 11.554 0 0 1 4.4 16C4.4 9.593 9.593 4.4 16 4.4S27.6 9.593 27.6 16 22.407 27.6 16 27.6zm6.338-8.664c-.347-.174-2.055-1.013-2.374-1.129-.319-.116-.551-.174-.783.174-.232.347-.899 1.129-1.101 1.36-.203.232-.405.261-.752.087-.347-.174-1.465-.54-2.79-1.72-1.031-.92-1.727-2.055-1.93-2.402-.202-.347-.022-.535.152-.708.156-.155.347-.405.521-.608.173-.202.231-.347.347-.578.115-.232.058-.435-.029-.608-.087-.174-.783-1.887-1.073-2.583-.283-.678-.57-.586-.783-.597l-.667-.012c-.232 0-.608.087-.927.434-.319.347-1.217 1.189-1.217 2.9 0 1.71 1.245 3.363 1.419 3.595.174.232 2.45 3.74 5.938 5.245.83.358 1.477.572 1.983.732.833.265 1.591.228 2.19.138.668-.1 2.055-.84 2.345-1.652.289-.812.289-1.507.202-1.652-.086-.144-.318-.231-.666-.405z"/>
      </svg>
    </a>
  );
}
