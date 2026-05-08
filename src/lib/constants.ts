export const SITE_NAME = "Liomet lenses";
export const SITE_TAGLINE = "Liomet lenses see life differently";
export const WHATSAPP_NUMBER = "212663742231";

export const NAV_LINKS = [
  { href: "#story", label: "القصة" },
  { href: "#chapters", label: "الفصول" },
  { href: "#reels", label: "المعرض" },
  { href: "#order", label: "اطلبي" },
] as const;

export const HERO_META_ITEMS = [
  { value: "100%", label: "طبيعي · Naturel" },
  { value: "24h", label: "توصيل سريع" },
  { value: "14 يوم", label: "إرجاع مجاني" },
  { value: "Édition 01", label: "كمية محدودة" },
] as const;

export const CHAPTERS = [
  {
    num: "01",
    title: "الراحة.",
    subtitle: "ارتداء خفيف طوال اليوم",
    desc: "عدساتنا مصنوعة من مادة الهيدروجيل عالية النفاذية للأكسجين، تمنح عينيك تنفسًا طبيعيًا طوال اليوم — دون جفاف أو إحساس بالثقل حتى بعد ساعات طويلة من الارتداء.",
  },
  {
    num: "02",
    title: "اللون.",
    subtitle: "ألوان تُبرز جمالك",
    desc: "تدرجات لونية مصمّمة بدقة لتتناسق مع جميع ألوان البشرة — من العسلي الدافئ إلى الأزرق الفاتح، كل لون يُضيف إشراقًا طبيعيًا يُعزز نظرتك دون مبالغة.",
  },
  {
    num: "03",
    title: "الأمان.",
    subtitle: "جودة طبية معتمدة",
    desc: "عدساتنا تخضع لأعلى معايير الجودة الطبية — خالية من المواد الضارة، معتمدة للاستخدام اليومي، وتأتي معبّأة في محلول معقّم يضمن نظافتها من اللحظة الأولى، ومرخّصة من وزارة الصحة.",
  },
] as const;

export const REELS_DATA = [
  { id: 1, name: "سارة · Casablanca", badge: "قبل / بعد", duration: "0:24" },
  { id: 2, name: "يمنى · Alger", badge: "شهادة", duration: "0:48" },
  { id: 3, name: "دليل سريع", badge: "طريقة الاستخدام", duration: "1:02" },
  { id: 4, name: "إطلاق Edition 01", badge: "جديد", duration: "0:36" },
  { id: 5, name: "أمينة · Rabat", badge: "قبل / بعد", duration: "0:18" },
  { id: 6, name: "نور ن. · Tanger", badge: "مراجعة", duration: "0:55" },
] as const;

export const FOOTER_LINKS = {
  المتجر: ["المجموعة", "جديد", "Édition 01", "بطاقات هدية"],
  المساعدة: ["الشحن والتوصيل", "سياسة الإرجاع", "الأسئلة الشائعة", "اتصلي بنا"],
  تابعينا: ["Instagram", "TikTok", "Facebook", "WhatsApp"],
} as const;
