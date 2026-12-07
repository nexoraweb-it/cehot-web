import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/seo";

const display = Fraunces({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap" });
const sans = Plus_Jakarta_Sans({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  // ?v= önbellek kırmak içindir; ikon dosyaları değişirse artırın.
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "48x48" },
      { url: "/icon.png?v=2", type: "image/png", sizes: "96x96" },
      { url: "/icon-192.png?v=2", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png?v=2", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180" }],
  },
  title: "ÇEHOT — Çekmeköy Eğitimcileri Halk Oyunları Topluluğu",
  description:
    "Çekmeköy'deki eğitimcilerin öncülüğünde Anadolu halk oyunları kültürünü disiplinle yaşatan topluluk. Her seviyeden katılımcıya açık — ön başvuru formunu doldurun.",
  openGraph: { title: "ÇEHOT — Halk Oyunları Topluluğu", description: "Bir araya gelelim, kültürümüzü birlikte oynayalım.", locale: "tr_TR", type: "website", url: SITE_URL, siteName: "ÇEHOT" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
