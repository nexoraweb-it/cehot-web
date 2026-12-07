import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ÇEHOT — Çekmeköy Eğitimcileri Halk Oyunları Topluluğu",
    short_name: "ÇEHOT",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#380A11",
    icons: [
      { src: "/icon-192.png?v=1", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png?v=1", sizes: "512x512", type: "image/png" },
    ],
  };
}
