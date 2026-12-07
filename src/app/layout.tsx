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

const DESCRIPTION =
  "ÇEHOT — Çekmeköy'de halk oyunları kültürünü yaşayın, Anadolu danslarını öğrenin, sahne heyecanını paylaşın. ÇEHOT'ta yerinizi alın!";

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
  description: DESCRIPTION,
  openGraph: { title: "ÇEHOT — Halk Oyunları Topluluğu", description: DESCRIPTION, locale: "tr_TR", type: "website", url: SITE_URL, siteName: "ÇEHOT" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" suppressHydrationWarning className={`${display.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
