"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import type { OrderFormData } from "@/lib/types";

interface Offer {
  id: number;
  title: string;
  price: string;
  discount: string | null;
  isBestValue: boolean;
  isDuo: boolean;
  imageUrl: string;
}

const OFFERS: Offer[] = [
  {
    id: 7,
    title: "قطعة واحدة",
    price: "349 dh",
    discount: null,
    isBestValue: false,
    isDuo: false,
    imageUrl: "/uploads/Screenshot_2026_04_27_at_17_45_28_08f6b03ce9.png",
  },
  {
    id: 5,
    title: "عرض قطعتين",
    price: "549 dh",
    discount: "مع خصم 22%",
    isBestValue: true,
    isDuo: true,
    imageUrl: "/uploads/Screenshot_2026_04_27_at_17_44_43_905d012485.png",
  },
];

const COLOR_OPTIONS = [
  { id: "la_gray",      label: "La Gray",        hex: "#AAB4BC" },
  { id: "liomet",       label: "Liomet",          hex: "#C4A882" },
  { id: "morengo",      label: "Morengo",         hex: "#4A3728" },
  { id: "candy_brown",  label: "Candy Brown",     hex: "#7B4B2A" },
  { id: "pixie_green",  label: "Pixie Green",     hex: "#7AAE82" },
  { id: "pixie_bleu",   label: "Pixie Bleu",      hex: "#6B96BE" },
  { id: "spanish_gray", label: "Spanish Gray",    hex: "#8E9BAA" },
  { id: "diva_green",   label: "Diva Green",      hex: "#4E7A50" },
  { id: "nutella",      label: "Nutella",         hex: "#6B3A2A" },
  { id: "lemon",        label: "Lemon",           hex: "#C8B84A" },
  { id: "pale_gray",    label: "Pale Gray",       hex: "#C4CDD4" },
];

const DEFAULT_COLOR = COLOR_OPTIONS[0].id;

type LensType = "cosmetic" | "medical";

export default function Order() {
  const [lensType, setLensType] = useState<LensType>("cosmetic");
  const [selectedId, setSelectedId] = useState<number>(
    OFFERS.find((o) => o.isBestValue)?.id ?? OFFERS[0]?.id ?? 1,
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof OrderFormData, string>>>({});
  const [form, setForm] = useState<OrderFormData>({
    color: DEFAULT_COLOR,
    color2: DEFAULT_COLOR,
    fullName: "",
    phone: "",
    city: "",
    address: "",
    offerId: selectedId,
  });
  const [showModal, setShowModal] = useState(false);

  function resetForm() {
    setError(null);
    setFieldErrors({});
    setForm({ color: DEFAULT_COLOR, color2: DEFAULT_COLOR, fullName: "", phone: "", city: "", address: "", offerId: selectedId });
  }

  const selectedOffer = OFFERS.find((o) => o.id === selectedId);
  const isDuo = selectedOffer?.isDuo ?? false;

  const MEDICAL_SURCHARGE = 100;

  function effectivePrice(raw: string): number {
    const base = Number.parseFloat(raw.replace(/[^\d.]/g, ""));
    return lensType === "medical" ? base + MEDICAL_SURCHARGE : base;
  }

  function handleChange(field: keyof OrderFormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  async function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault();

    const errors: Partial<Record<keyof OrderFormData, string>> = {};
    if (!form.fullName.trim()) errors.fullName = "يرجى إدخال الاسم الكامل";
    if (!form.phone.trim()) errors.phone = "يرجى إدخال رقم الهاتف";
    if (!form.city.trim()) errors.city = "يرجى إدخال المدينة";
    if (!form.address.trim()) errors.address = "يرجى إدخال العنوان";
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const priceNum = effectivePrice(selectedOffer?.price ?? "0");
      const lensLabel = lensType === "medical" ? "طبية" : "تجميلية";
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          phone: form.phone,
          city: form.city,
          address: form.address,
          color: form.color,
          color2: form.color2,
          isDuo,
          offerTitle: `${selectedOffer?.title ?? ""} — ${lensLabel}`,
          offerPrice: priceNum,
        }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (!json.success) throw new Error(json.error ?? "Unknown error");
      setShowModal(true);
    } catch {
      setError("حدث خطأ أثناء إرسال طلبكِ. يرجى المحاولة مجدداً أو التواصل معنا عبر الواتساب.");
    } finally {
      setLoading(false);
    }
  }

  function openWhatsApp() {
    const offerLabel = selectedOffer ? `${selectedOffer.title} — ${selectedOffer.price}` : "";
    const c1 = COLOR_OPTIONS.find((c) => c.id === form.color)?.label ?? form.color;
    const c2 = COLOR_OPTIONS.find((c) => c.id === form.color2)?.label ?? form.color2;
    const colorLine = isDuo ? `\nاللون 1: ${c1}\nاللون 2: ${c2}` : `\nاللون: ${c1}`;
    const lensLabel = lensType === "medical" ? "طبية" : "تجميلية";
    const msg = `السلام عليكم، أرغب في طلب من Liomet Lenses.${form.fullName ? "\nالاسم: " + form.fullName : ""}${form.phone ? "\nالهاتف: " + form.phone : ""}${colorLine}\nالعرض: ${offerLabel}\nنوع العدسات: ${lensLabel}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, "_blank");
  }

  return (
    <>
      {showModal && globalThis.window !== undefined && createPortal(
        <SuccessModal
          name={form.fullName}
          offer={selectedOffer?.title ?? ""}
          onClose={() => { setShowModal(false); resetForm(); }}
        />,
        document.body
      )}

      <section id="order" className="bg-white py-10 px-4 sm:px-6">
        <div className="max-w-3xl md:max-w-5xl mx-auto">

          {/* Lens type selector */}
          <div className="mb-6">
            <p className="font-bold text-brand-ink mb-3 text-[15px]">
              نوع العدسات<span className="text-red-500 ms-0.5">*</span>
            </p>
            <label className="flex items-center gap-3 mb-2.5 cursor-pointer">
              <input
                type="radio"
                name="lensType"
                value="cosmetic"
                checked={lensType === "cosmetic"}
                onChange={() => setLensType("cosmetic")}
                className="w-5 h-5 accent-brand-rose cursor-pointer"
              />
              <span className="text-brand-ink text-[15px]">
                عدسات تجميلية <span className="text-brand-ink-2">(349dh)</span>
              </span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="radio"
                name="lensType"
                value="medical"
                checked={lensType === "medical"}
                onChange={() => setLensType("medical")}
                className="w-5 h-5 accent-brand-rose cursor-pointer"
              />
              <span className="text-brand-ink text-[15px]">
                عدسات طبية / تصحيح النظر إبتداءً من <span className="text-brand-ink-2">(449 dh)</span>
              </span>
            </label>
          </div>

          {/* Offer cards */}
          <div className="grid grid-cols-2 gap-3 mb-5">
            {OFFERS.map((offer) => (
              <StoreOfferCard
                key={offer.id}
                offer={offer}
                active={selectedId === offer.id}
                onClick={() => { setSelectedId(offer.id); setForm((p) => ({ ...p, offerId: offer.id })); }}
                displayPrice={`${effectivePrice(offer.price).toFixed(2)} dh`}
              />
            ))}
          </div>

          {/* Color selector(s) */}
          <form onSubmit={handleSubmit}>
            {isDuo ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <ColorSelectBox label="Couleur" slot="#1" value={form.color} onChange={(v) => handleChange("color", v)} />
                <ColorSelectBox label="Couleur" slot="#2" value={form.color2} onChange={(v) => handleChange("color2", v)} />
              </div>
            ) : (
              <div className="mb-5">
                <ColorSelectBox label="Couleur" slot="#1" value={form.color} onChange={(v) => handleChange("color", v)} />
              </div>
            )}

            {/* Form fields */}
            <div className="flex flex-col gap-3 mb-5">
              <StoreField
                label="/ الاسم الكامل Nom Complet"
                placeholder="/ الاسم الكامل Nom Complet"
                value={form.fullName}
                onChange={(v) => handleChange("fullName", v)}
                error={fieldErrors.fullName}
                icon={<UserIcon />}
              />
              <StoreField
                label="/ رقم الهاتف Numéro"
                placeholder="/ رقم الهاتف Numéro"
                inputMode="tel"
                value={form.phone}
                onChange={(v) => handleChange("phone", v)}
                error={fieldErrors.phone}
                icon={<PhoneIcon />}
              />
              <StoreField
                label="/ المدينة Ville"
                placeholder="/ المدينة Ville"
                value={form.city}
                onChange={(v) => handleChange("city", v)}
                error={fieldErrors.city}
                icon={<PinIcon />}
              />
              <StoreField
                label="/ العنوان Adresse"
                placeholder="/ العنوان Adresse"
                value={form.address}
                onChange={(v) => handleChange("address", v)}
                error={fieldErrors.address}
                icon={<PinIcon />}
              />
            </div>

            {/* Buttons */}
            <div id="order-buttons" className="flex flex-col gap-3">
              <button
                type="button"
                onClick={openWhatsApp}
                className="w-full bg-brand-whatsapp hover:bg-brand-whatsapp-2 text-white font-bold text-[15px] py-4 rounded-lg flex items-center justify-center gap-3 transition-colors duration-200"
              >
                <WAIcon />
                تواصلي معنا عبر الواتساب
              </button>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-brand-pink-mid hover:bg-brand-pink-deep text-white font-bold text-[15px] py-4 rounded-lg flex flex-col items-center justify-center gap-0.5 transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"/>
                      <path className="opacity-80" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"/>
                    </svg>
                    جارٍ تأكيد طلبكِ…
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <CartIcon />
                    اطلبي الآن
                  </span>
                )}
                {!loading && <span className="text-[12px] font-normal opacity-90">توصيل مجاني اليوم 🔥</span>}
              </button>
            </div>

            {error && <p className="text-red-500 text-sm text-center mt-3">{error}</p>}
          </form>

        </div>
      </section>
    </>
  );
}

/* ── Store Offer Card ── */
function StoreOfferCard({
  offer,
  active,
  onClick,
  displayPrice,
}: Readonly<{
  offer: Offer;
  active: boolean;
  onClick: () => void;
  displayPrice: string;
}>) {
  const imgUrl = offer.imageUrl;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative flex flex-col items-center text-center rounded-xl border-2 p-3 sm:p-4 cursor-pointer transition-all duration-150 w-full bg-white ${
        active ? "border-brand-rose bg-[#fdf5f6]" : "border-gray-200 hover:border-gray-300"
      }`}
    >
      {/* Best value badge */}
      {offer.isBestValue && (
        <span className="absolute top-2 right-2 bg-brand-ink text-white text-[10px] font-bold px-2 py-1 rounded-full whitespace-nowrap">
          Le plus populaire
        </span>
      )}

      {/* Radio circle */}
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mb-3 ${active ? "border-brand-rose" : "border-gray-300"}`}>
        {active && <span className="w-2.5 h-2.5 rounded-full bg-brand-rose" />}
      </div>

      {/* Image */}
      <div className="w-full aspect-square rounded-lg overflow-hidden mb-3">
        {imgUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src={imgUrl} alt={offer.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-brand-pink-soft" />
        )}
      </div>

      {/* Title */}
      <span className="font-bold text-brand-ink text-[14px] sm:text-[16px] mb-1">{offer.title}</span>

      {/* Discount badge */}
      {offer.discount && (
        <span className="inline-block bg-brand-pink-mid text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full mb-2">
          {offer.discount}
        </span>
      )}

      {/* Price */}
      <span className="font-bold text-brand-ink text-[16px] sm:text-[18px] mt-auto">
        {displayPrice}
      </span>
    </button>
  );
}

/* ── Color Select Box — custom dropdown with color circles ── */
function ColorSelectBox({
  label,
  slot,
  value,
  onChange,
}: Readonly<{
  label: string;
  slot: string;
  value: string;
  onChange: (v: string) => void;
}>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected = COLOR_OPTIONS.find((c) => c.id === value) ?? COLOR_OPTIONS[0];

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  return (
    <div className="border border-gray-200 rounded-lg p-3 bg-[#f9f9f9] relative" ref={ref}>
      <p className="text-[12px] text-brand-ink-2 font-medium mb-2">
        {label} <span className="font-bold text-brand-ink">{slot}</span>
      </p>

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 w-full bg-white border border-gray-200 rounded-md py-2.5 px-3 text-[14px] text-brand-ink focus:border-brand-rose focus:outline-none"
      >
        <span
          className="w-5 h-5 rounded-full shrink-0 border border-black/10"
          style={{ backgroundColor: selected.hex }}
        />
        <span className="flex-1 text-start">{selected.label}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
          className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-150 ${open ? "rotate-180" : ""}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown list */}
      {open && (
        <div className="absolute left-3 right-3 top-full mt-1 z-50 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden">
          {COLOR_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => { onChange(opt.id); setOpen(false); }}
              className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-[14px] text-start transition-colors hover:bg-gray-50 ${opt.id === value ? "bg-brand-pink-blush" : ""}`}
            >
              <span
                className="w-5 h-5 rounded-full shrink-0 border border-black/10"
                style={{ backgroundColor: opt.hex }}
              />
              <span className="flex-1">{opt.label}</span>
              {opt.id === value && (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-3.5 h-3.5 text-brand-rose shrink-0">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Store Field ── */
function StoreField({
  label,
  placeholder,
  type = "text",
  inputMode,
  value,
  onChange,
  error,
  icon,
}: Readonly<{
  label: string;
  placeholder: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  value: string;
  onChange: (v: string) => void;
  error?: string;
  icon: React.ReactNode;
}>) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
      <span className="text-[13px] font-bold text-brand-ink sm:w-48 sm:shrink-0 sm:text-end">
        {label}<span className="text-red-500 ms-0.5">*</span>
      </span>
      <div className="flex-1 flex flex-col gap-1">
        <div className={`flex items-center gap-2.5 border rounded-lg px-3 py-3 bg-white transition-colors focus-within:border-brand-rose ${error ? "border-red-400" : "border-gray-300"}`}>
          <span className="shrink-0 text-brand-ink-3">{icon}</span>
          <input
            type={type}
            inputMode={inputMode}
            placeholder={placeholder}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 border-none outline-none text-[14px] text-brand-ink bg-transparent placeholder:text-gray-400"
          />
        </div>
        {error && <p className="text-red-500 text-[11px]">{error}</p>}
      </div>
    </div>
  );
}

/* ── Success Modal ── */
function SuccessModal({ name, offer, onClose }: Readonly<{ name: string; offer: string; onClose: () => void }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  useEffect(() => { dialogRef.current?.showModal(); }, []);

  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleDialogClick}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[24px] p-6 sm:p-8 text-center shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <button type="button" aria-label="إغلاق" onClick={onClose}
        className="absolute top-4 left-4 w-8 h-8 rounded-full bg-gray-100 grid place-items-center text-brand-ink-3 hover:text-brand-ink">
        ✕
      </button>
      <div className="w-16 h-16 rounded-full bg-brand-pink-blush flex items-center justify-center mx-auto mb-5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-8 h-8 text-brand-rose">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>
      <h3 className="font-bold text-[24px] text-brand-ink mb-2">تم تأكيد طلبكِ!</h3>
      {name && <p className="text-brand-ink-2 text-base mb-1">شكرًا لكِ، <strong>{name}</strong></p>}
      {offer && <p className="text-brand-ink-3 text-sm mb-5">{offer}</p>}
      <p className="text-brand-ink-2 text-[15px] leading-relaxed mb-6">
        طلبكِ وصلنا بنجاح. سيتواصل معكِ فريقنا قريبًا لتأكيد موعد التوصيل.
      </p>
      <button type="button" onClick={onClose}
        className="w-full py-4 rounded-xl bg-brand-pink-mid text-white font-bold text-[15px] hover:bg-brand-pink-deep transition-colors">
        حسنًا، شكرًا!
      </button>
    </dialog>
  );
}

/* ── SVG Icons ── */
function UserIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4.5 h-4.5">
      <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4.5 h-4.5">
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="w-4.5 h-4.5">
      <path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
function WAIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className="w-5 h-5 shrink-0" aria-hidden="true">
      <path d="M16 2C8.268 2 2 8.268 2 16c0 2.428.638 4.706 1.751 6.683L2 30l7.497-1.721A13.937 13.937 0 0 0 16 30c7.732 0 14-6.268 14-14S23.732 2 16 2zm0 25.6a11.55 11.55 0 0 1-5.89-1.613l-.422-.252-4.453 1.022 1.057-4.33-.276-.443A11.554 11.554 0 0 1 4.4 16C4.4 9.593 9.593 4.4 16 4.4S27.6 9.593 27.6 16 22.407 27.6 16 27.6zm6.338-8.664c-.347-.174-2.055-1.013-2.374-1.129-.319-.116-.551-.174-.783.174-.232.347-.899 1.129-1.101 1.36-.203.232-.405.261-.752.087-.347-.174-1.465-.54-2.79-1.72-1.031-.92-1.727-2.055-1.93-2.402-.202-.347-.022-.535.152-.708.156-.155.347-.405.521-.608.173-.202.231-.347.347-.578.115-.232.058-.435-.029-.608-.087-.174-.783-1.887-1.073-2.583-.283-.678-.57-.586-.783-.597l-.667-.012c-.232 0-.608.087-.927.434-.319.347-1.217 1.189-1.217 2.9 0 1.71 1.245 3.363 1.419 3.595.174.232 2.45 3.74 5.938 5.245.83.358 1.477.572 1.983.732.833.265 1.591.228 2.19.138.668-.1 2.055-.84 2.345-1.652.289-.812.289-1.507.202-1.652-.086-.144-.318-.231-.666-.405z" />
    </svg>
  );
}
function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5 shrink-0">
      <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}
