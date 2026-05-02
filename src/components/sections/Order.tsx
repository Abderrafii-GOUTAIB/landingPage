"use client";

import { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import RevealWrapper from "@/components/ui/RevealWrapper";
import { WHATSAPP_NUMBER } from "@/lib/constants";
import { strapiMediaUrl } from "@/lib/strapi";
import type { StrapiOffer } from "@/lib/strapi-types";
import type { OrderFormData } from "@/lib/types";

interface OrderProps {
  data?: StrapiOffer[] | null;
}

const DEFAULT_OFFERS: StrapiOffer[] = [
  {
    id: 1,
    documentId: "solo",
    title: "Solo · قطعة واحدة",
    descAr: "قطعة واحدة من Édition 01 — مثالية للتجربة الأولى.",
    price: "349 dh",
    originalPrice: null,
    discount: null,
    priceExtra: "+ شحن",
    isBestValue: false,
    isDuo: false,
    image: null,
    sortOrder: 0,
  },
  {
    id: 2,
    documentId: "duo",
    title: "Duo · قطعتين",
    descAr: "قطعتين بسعر استثنائي — للعناية اليومية أو لمشاركتها مع المقربات.",
    price: "549 dh",
    originalPrice: "699 dh",
    discount: "‑27% · شحن مجاني",
    priceExtra: null,
    isBestValue: true,
    isDuo: true,
    image: null,
    sortOrder: 1,
  },
];

const COLOR_OPTIONS = [
  { id: "marron", label: "#1 — Marron · بني", hex: "#6B3A2A" },
  { id: "honey", label: "#2 — Honey · عسلي", hex: "#C49A3C" },
  { id: "hazel", label: "#3 — Hazel · بندقي", hex: "#8B7355" },
  { id: "grey", label: "#4 — Grey · رمادي", hex: "#8E9BAA" },
  { id: "blue", label: "#5 — Blue · أزرق", hex: "#5B7B9A" },
];

const DEFAULT_COLOR = COLOR_OPTIONS[0].id;

export default function Order({ data }: Readonly<OrderProps>) {
  const offers = data && data.length > 0 ? data : DEFAULT_OFFERS;

  const [selectedId, setSelectedId] = useState<number>(
    offers.find((o) => o.isBestValue)?.id ?? offers[0]?.id ?? 1,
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

  const selectedOffer = offers.find((o) => o.id === selectedId);
  const isDuo = selectedOffer?.isDuo ?? false;
  let submitLabel = "تأكيد الطلب · Confirmer la commande";
  if (loading) submitLabel = "...";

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
      const priceNum = Number.parseFloat(
        (selectedOffer?.price ?? "0").replaceAll(/[^\d.]/g, ""),
      );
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
          offerTitle: selectedOffer?.title ?? "",
          offerPrice: priceNum,
        }),
      });
      const json = (await res.json()) as { success: boolean; error?: string };
      if (!json.success) throw new Error(json.error ?? "Unknown error");
      setShowModal(true);
    } catch {
      setError(
        "حدث خطأ أثناء إرسال طلبكِ. يرجى المحاولة مجدداً أو التواصل معنا عبر الواتساب.",
      );
    } finally {
      setLoading(false);
    }
  }

  function openWhatsApp() {
    const offerLabel = selectedOffer
      ? `${selectedOffer.title} — ${selectedOffer.price}`
      : "";
    const c1 =
      COLOR_OPTIONS.find((c) => c.id === form.color)?.label ?? form.color;
    const c2 =
      COLOR_OPTIONS.find((c) => c.id === form.color2)?.label ?? form.color2;
    const colorLine = isDuo
      ? `\nاللون 1: ${c1}\nاللون 2: ${c2}`
      : `\nاللون: ${c1}`;
    const msg = `السلام عليكم، أرغب في طلب من Maison Lumière.${form.fullName ? "\nالاسم: " + form.fullName : ""}${form.phone ? "\nالهاتف: " + form.phone : ""}${colorLine}\nالعرض: ${offerLabel}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
    );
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
    <section
      id="order"
      className="relative py-30 bg-brand-ink text-white overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(40% 30% at 80% 20%, rgba(244,185,189,.18), transparent 60%), radial-gradient(30% 25% at 10% 90%, rgba(217,122,130,.15), transparent 60%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-8 sm:px-5 relative z-10">
        {/* Section head */}
        <div className="text-center max-w-190 mx-auto mb-15">
          <p className="font-mono text-[11px] tracking-[0.24em] text-brand-pink-mid uppercase mb-4">
            ◆ Commander · اطلبي
          </p>
          <h2 className="font-serif font-light text-[clamp(40px,6vw,76px)] leading-none tracking-[-0.01em] my-4">
            ثلاث خطوات، و<em className="italic text-brand-pink-mid">نظرة</em>{" "}
            تتكلّم.
          </h2>
          <div className="h-px w-15 mx-auto my-6 bg-linear-to-r from-transparent via-brand-gold to-transparent" />
          <p className="text-white/70 text-base max-w-[50ch] mx-auto m-0">
            اختاري عرضكِ، أملئي البيانات، واستلمي طلبكِ في باب منزلكِ. الدفع عند
            الاستلام متاح.
          </p>
        </div>

        {/* Panel */}
        <RevealWrapper className="max-w-230 mx-auto bg-white text-brand-ink rounded-[20px] overflow-hidden shadow-[0_60px_120px_-40px_rgba(0,0,0,0.5)]">
          {/* Offer cards grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 border-b border-brand-line">
            {offers.map((offer) => (
              <OfferCard
                key={offer.id}
                offer={offer}
                active={selectedId === offer.id}
                onClick={() => setSelectedId(offer.id)}
              />
            ))}
          </div>

          {/* Order form */}
          <form className="p-8 sm:p-5" onSubmit={handleSubmit}>
            <SectionTitle>تفاصيل الطلب</SectionTitle>

            {/* Color picker(s) */}
            {isDuo ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                <ColorPickerField
                  label="اللون الأول · Couleur 1"
                  value={form.color}
                  onChange={(v) => handleChange("color", v)}
                />
                <ColorPickerField
                  label="اللون الثاني · Couleur 2"
                  value={form.color2}
                  onChange={(v) => handleChange("color2", v)}
                />
              </div>
            ) : (
              <ColorPickerField
                label="اللون · Couleur"
                value={form.color}
                onChange={(v) => handleChange("color", v)}
              />
            )}

            <FormField label="الاسم الكامل · Nom Complet" error={fieldErrors.fullName}>
              <UserIcon />
              <input
                placeholder="الاسم الكامل / Nom Complet"
                value={form.fullName}
                onChange={(e) => handleChange("fullName", e.target.value)}
                className="border-none outline-none w-full bg-transparent font-sans text-[15px] text-brand-ink placeholder:text-brand-ink-3"
              />
            </FormField>

            {/* Phone + City — 2-col grid for paired short fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
              <FormField label="الهاتف · Numéro" error={fieldErrors.phone}>
                <PhoneIcon />
                <input
                  type="tel"
                  placeholder="06 00 00 00 00"
                  value={form.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  className="border-none outline-none w-full bg-transparent font-sans text-[15px] text-brand-ink placeholder:text-brand-ink-3"
                />
              </FormField>
              <FormField label="المدينة · Ville" error={fieldErrors.city}>
                <PinIcon />
                <input
                  placeholder="Casablanca"
                  value={form.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="border-none outline-none w-full bg-transparent font-sans text-[15px] text-brand-ink placeholder:text-brand-ink-3"
                />
              </FormField>
            </div>

            <FormField label="العنوان · Adresse" error={fieldErrors.address}>
              <HomeIcon />
              <input
                placeholder="الشارع، الحي، الرقم"
                value={form.address}
                onChange={(e) => handleChange("address", e.target.value)}
                className="border-none outline-none w-full bg-transparent font-sans text-[15px] text-brand-ink placeholder:text-brand-ink-3"
              />
            </FormField>

            <div className="flex flex-col gap-3 mt-5.5">
              <button
                type="button"
                onClick={openWhatsApp}
                className="bg-brand-whatsapp text-white py-4.5 px-6 rounded-xl border-none cursor-pointer text-[15px] font-bold flex items-center justify-center gap-3 transition-all duration-200 hover:bg-brand-whatsapp-2 hover:-translate-y-px"
              >
                <WAIcon />
                تواصلي معنا عبر الواتساب · Commander via WhatsApp
              </button>

              <button
                type="submit"
                disabled={loading}
                className="relative bg-brand-ink text-white py-5.5 px-6 rounded-xl border-none cursor-pointer text-base font-bold flex flex-col items-center justify-center gap-1 transition-all duration-200 hover:bg-brand-rose overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <span className="absolute inset-px rounded-[11px] border border-brand-gold/40 pointer-events-none" />
                <span className="relative">{submitLabel}</span>
                <span className="relative font-mono text-[10px] tracking-[0.18em] text-brand-gold uppercase">
                  ◆ Édition Limitée · توصيل خلال 24 ساعة
                </span>
              </button>

              {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
              )}
            </div>

            <div className="flex justify-around gap-4 flex-wrap mt-5.5 pt-5.5 border-t border-brand-line text-brand-ink-3 text-xs">
              {[
                "الدفع عند الاستلام",
                "شحن آمن للتتبع",
                "إرجاع مجاني خلال 14 يوم",
              ].map((t) => (
                <span key={t} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-rose inline-block shrink-0" />
                  {t}
                </span>
              ))}
            </div>
          </form>
        </RevealWrapper>
      </div>
    </section>
    </>
  );
}

/* ── Success modal ── */
function SuccessModal({
  name,
  offer,
  onClose,
}: Readonly<{ name: string; offer: string; onClose: () => void }>) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  function handleDialogClick(e: React.MouseEvent<HTMLDialogElement>) {
    if (e.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleDialogClick}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-[24px] p-6 sm:p-8 text-center shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4)] backdrop:bg-black/60 backdrop:backdrop-blur-sm max-h-[90vh] overflow-y-auto"
    >
      {/* Close */}
      <button
        type="button"
        aria-label="إغلاق"
        onClick={onClose}
        className="absolute top-4 left-4 w-8 h-8 rounded-full bg-brand-bg grid place-items-center text-brand-ink-3 hover:text-brand-ink transition-colors"
      >
        ✕
      </button>

      {/* Icon */}
      <div className="w-16 h-16 rounded-full bg-brand-pink-blush flex items-center justify-center mx-auto mb-5">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-8 h-8 text-brand-rose">
          <path d="M20 6L9 17l-5-5" />
        </svg>
      </div>

      <h3 className="font-serif text-[28px] font-medium text-brand-ink mb-2">
        تم تأكيد طلبكِ!
      </h3>
      {name && (
        <p className="text-brand-ink-2 text-base mb-1">
          شكرًا لكِ، <strong>{name}</strong>
        </p>
      )}
      {offer && (
        <p className="text-brand-ink-3 text-sm mb-5">{offer}</p>
      )}
      <p className="text-brand-ink-2 text-[15px] leading-relaxed mb-6">
        طلبكِ وصلنا بنجاح. سيتواصل معكِ فريقنا قريبًا لتأكيد موعد التوصيل. عيونكِ في أيدٍ أمينة.
      </p>

      <button
        type="button"
        onClick={onClose}
        className="w-full py-4 rounded-xl bg-brand-ink text-white font-bold text-[15px] tracking-wide hover:bg-brand-rose transition-colors duration-200"
      >
        حسنًا، شكرًا!
      </button>
    </dialog>
  );
}

/* ── Custom color picker ── */
function ColorPickerField({
  label,
  value,
  onChange,
}: Readonly<{
  label: string;
  value: string;
  onChange: (id: string) => void;
}>) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const selected =
    COLOR_OPTIONS.find((c) => c.id === value) ?? COLOR_OPTIONS[0];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node))
        setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="flex flex-col gap-1.5 mb-3 relative" ref={ref}>
      <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-ink-3">
        {label}
      </label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2.5 border-[1.5px] border-brand-line bg-white rounded-[10px] px-4 py-3.25 transition-all duration-150 focus:border-brand-rose focus:shadow-[0_0_0_4px_rgba(184,86,97,.12)] w-full text-start"
      >
        <span
          className="w-4.5 h-4.5 rounded-full shrink-0 border border-black/10"
          style={{ background: selected.hex }}
        />
        <span className="flex-1 font-sans text-[15px] text-brand-ink">
          {selected.label}
        </span>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className={`w-4 h-4 text-brand-ink-3 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-brand-line rounded-[12px] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.15)] z-50 overflow-hidden">
          {COLOR_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                onChange(opt.id);
                setOpen(false);
              }}
              className={`flex items-center gap-3 w-full px-4 py-2.5 text-start transition-colors duration-100 hover:bg-brand-bg ${opt.id === value ? "bg-brand-pink-blush" : ""}`}
            >
              <span
                className="w-5 h-5 rounded-full shrink-0 border border-black/10"
                style={{ background: opt.hex }}
              />
              <span className="font-sans text-[14px] text-brand-ink">
                {opt.label}
              </span>
              {opt.id === value && (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="w-3.5 h-3.5 text-brand-rose ms-auto shrink-0"
                >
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

/* ── Offer card ── */
function OfferCard({
  offer,
  active,
  onClick,
}: Readonly<{
  offer: StrapiOffer;
  active: boolean;
  onClick: () => void;
}>) {
  const imgUrl = offer.image ? strapiMediaUrl(offer.image.url) : "";

  const placeholderBg = offer.isDuo
    ? "radial-gradient(40% 35% at 35% 45%, #f0d4c0 0 35%, transparent 38%), radial-gradient(40% 35% at 70% 55%, #d8a98c 0 35%, transparent 38%), linear-gradient(135deg, #f4b9bd, #e89aa0)"
    : "radial-gradient(50% 40% at 50% 45%, #f0d4c0 0 40%, transparent 42%), linear-gradient(135deg, #fbe5e7, #f4b9bd)";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative p-7 sm:p-5 w-full text-start cursor-pointer transition-colors duration-200 border-e border-brand-line last:border-e-0 sm:last:border-e-0 ${active ? "bg-brand-pink-blush" : "bg-white hover:bg-brand-bg-cream"}`}
    >
      {offer.isBestValue && (
        <span className="absolute top-4 left-4 bg-brand-ink text-white font-mono text-[10px] font-medium px-3 py-1.5 rounded-full tracking-[0.18em] uppercase">
          الأكثر مبيعا
        </span>
      )}

      <div className="aspect-square rounded-xl overflow-hidden mb-4.5">
        {imgUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imgUrl}
            alt={offer.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{ background: placeholderBg }}
          />
        )}
      </div>

      <div className="flex justify-between items-baseline gap-3.5 mb-2.5">
        <b className="font-serif font-medium text-2xl leading-none">
          {offer.title}
        </b>
        {offer.discount && (
          <span className="bg-brand-pink-mid text-brand-ink text-[11px] font-bold px-2.5 py-1 rounded-full tracking-[0.04em] whitespace-nowrap">
            {offer.discount}
          </span>
        )}
      </div>

      <p className="text-brand-ink-2 text-[13px] m-0 mb-3">{offer.descAr}</p>

      <div className="flex justify-between items-center pt-3.5 border-t border-dashed border-brand-line">
        <div className="font-serif text-[28px] font-semibold text-brand-rose">
          {offer.originalPrice && (
            <s className="text-sm text-brand-ink-3 font-normal me-2">
              {offer.originalPrice}
            </s>
          )}
          {offer.price}
        </div>
        <div
          className={`w-5.5 h-5.5 rounded-full border-2 grid place-items-center transition-colors duration-200 ${active ? "border-brand-rose" : "border-brand-line"}`}
        >
          {active && (
            <span className="w-2.5 h-2.5 rounded-full bg-brand-rose" />
          )}
        </div>
      </div>
    </button>
  );
}

/* ── Form helpers ── */
function SectionTitle({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex items-center gap-3 mb-4.5">
      <b className="font-serif font-medium text-[22px]">{children}</b>
      <span className="flex-1 h-px bg-brand-line" />
    </div>
  );
}

function FormField({
  label,
  error,
  children,
}: Readonly<{ label: string; error?: string; children: React.ReactNode }>) {
  return (
    <div className="flex flex-col gap-1.5 mb-3">
      <label className="font-mono text-[10px] tracking-[0.18em] uppercase text-brand-ink-3">
        {label}
      </label>
      <div className={`flex items-center gap-2.5 border-[1.5px] bg-white rounded-[10px] px-4 py-3.25 transition-all duration-150 focus-within:shadow-[0_0_0_4px_rgba(184,86,97,.12)] ${error ? "border-red-400 focus-within:border-red-500" : "border-brand-line focus-within:border-brand-rose"}`}>
        {children}
      </div>
      {error && <p className="text-red-500 text-[11px] mt-0.5">{error}</p>}
    </div>
  );
}

/* ── SVG icons ── */
function UserIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4.5 h-4.5 text-brand-rose shrink-0"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 4-7 8-7s8 3 8 7" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4.5 h-4.5 text-brand-rose shrink-0"
    >
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4.5 h-4.5 text-brand-rose shrink-0"
    >
      <path d="M12 21s-7-7-7-12a7 7 0 0 1 14 0c0 5-7 12-7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </svg>
  );
}
function HomeIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      className="w-4.5 h-4.5 text-brand-rose shrink-0"
    >
      <path d="M3 9l9-6 9 6v12H3z" />
      <path d="M9 21V12h6v9" />
    </svg>
  );
}
function WAIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5.5 h-5.5 shrink-0"
    >
      <path d="M20 3.5A11 11 0 0 0 3.6 18l-1.5 5.5 5.6-1.5A11 11 0 1 0 20 3.5zM12 20a8 8 0 0 1-4-1.1l-.3-.2-3.3.9.9-3.2-.2-.3A8 8 0 1 1 12 20zm4.5-5.8c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1c-.7-.4-1.4-.8-2-1.4-.5-.4-.9-1-1.3-1.5-.1-.2 0-.4.1-.5l.4-.4.2-.4c.1-.1 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.7-1 1.5-.9 2.4.1 1.1.6 2.1 1.3 3 1.4 2 3.2 3.4 5.4 4.1.5.2 1 .3 1.5.3.5 0 1.1-.1 1.5-.4.5-.3.9-.8 1-1.4.1-.3.1-.6 0-.8z" />
    </svg>
  );
}
