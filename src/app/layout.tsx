import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liomet lenses · See Life Differently",
  description:
    "مجموعة عناية مصنّعة بدقة عالية — تركيبة فاعلة، نتائج مرئية، وثقة تدوم طوال اليوم. Édition 01.",
  keywords: ["lumière", "beauté", "soins", "عناية", "جمال", "مستحضرات"],
  authors: [{ name: "Liomet lenses · See Life Differently" }],
  openGraph: {
    title: "Liomet lenses · See Life Differently",
    description: "Édition Limitée 01 · عناية فاخرة صُنعت بشغف",
    type: "website",
    locale: "ar_MA",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f7d7d9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
