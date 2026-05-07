"use client";

import { useEffect, useState } from "react";

export default function StickyBar() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = document.getElementById("order-buttons");
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => setHidden(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  if (hidden) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-brand-pink-mid shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
      <a href="#order" className="flex items-center justify-center gap-3 py-3.5 w-full">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5 shrink-0">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
        <div className="text-white text-center">
          <div className="font-bold text-[15px] leading-tight">اطلبي الآن</div>
          <div className="text-[11px] opacity-90">توصيل مجاني اليوم 🔥</div>
        </div>
      </a>
    </div>
  );
}
