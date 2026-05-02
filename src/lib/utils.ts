export function cn(...classes: (string | undefined | null | false)[]) {
  return classes.filter(Boolean).join(" ");
}

export function buildWhatsAppUrl(
  phone: string,
  name?: string,
  phoneNum?: string
): string {
  const message = `السلام عليكم، أرغب في طلب من Maison Lumière.${name ? "\nالاسم: " + name : ""}${phoneNum ? "\nالهاتف: " + phoneNum : ""}`;
  const encoded = encodeURIComponent(message);
  const num = phone.replace(/\D/g, "");
  return `https://wa.me/${num}?text=${encoded}`;
}
