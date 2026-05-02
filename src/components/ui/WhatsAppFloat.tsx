"use client";

import type { StrapiSiteSetting } from "@/lib/strapi-types";

interface WhatsAppFloatProps {
  data?: StrapiSiteSetting | null;
}

export default function WhatsAppFloat({ data }: Readonly<WhatsAppFloatProps>) {
  const number = data?.whatsappNumber ?? "";
  const href = `https://wa.me/${number}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="تواصل عبر واتساب"
      className="wa-pulse fixed bottom-5 left-5 z-50 w-15 h-15 rounded-full bg-brand-whatsapp text-white grid place-items-center shadow-lg"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-7.5 h-7.5" aria-hidden="true">
        <path d="M20 3.5A11 11 0 0 0 3.6 18l-1.5 5.5 5.6-1.5A11 11 0 1 0 20 3.5zM12 20a8 8 0 0 1-4-1.1l-.3-.2-3.3.9.9-3.2-.2-.3A8 8 0 1 1 12 20zm4.5-5.8c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1c-.7-.4-1.4-.8-2-1.4-.5-.4-.9-1-1.3-1.5-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.7-1 1.5-.9 2.4.1 1.1.6 2.1 1.3 3 1.4 2 3.2 3.4 5.4 4.1.5.2 1 .3 1.5.3.5 0 1.1-.1 1.5-.4.5-.3.9-.8 1-1.4.1-.3.1-.6 0-.8z" />
      </svg>
    </a>
  );
}
