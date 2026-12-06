// ⚠️ contactEmail yer tutucudur; gerçek adresle değiştirin.
export const site = {
  name: "ÇEHOT",
  fullName: "Çekmeköy Eğitimcileri Halk Oyunları Topluluğu",
  location: "Emlak Konut Çınarköy İlkokulu",
  address: "Güngören Mah. Kanuni Sultan Süleyman Cad. İlkokul No: 10, 34788 Çekmeköy/İstanbul",
  schedule: [{ day: "Salı ve Perşembe", time: "19:00 – 22:00", note: "Haftada iki gün düzenli çalışma" }],
  instagram: { handle: "@cehot34", url: "https://www.instagram.com/cehot34/" },
  contactEmail: "iletisim@cehot.example",
};

export const packageIncludes = [
  "Düzenli, planlı halk oyunları çalışmaları",
  "Sıfırdan başlayanlar için kademeli eğitim süreci",
  "Yöre oyunları ve sahne hazırlığı",
  "Topluluk etkinlikleri, yıl sonu gösterileri ve sosyal sorumluluk projeleri",
  "Sıcak, güvenli ve disiplinli çalışma ortamı",
];

// Ekip fotoğrafları: public/images/teams/
export const teams: { name: string; region: string; image: string }[] = [
  { name: "Roman Ekibimiz", region: "TRAKYA", image: "/images/teams/roman.jpg" },
  { name: "Sirtaki Ekibimiz", region: "EGE", image: "/images/teams/sirtaki.jpg" },
  { name: "Zeybek Ekibimiz", region: "EGE", image: "/images/teams/zeybek.jpg" },
  { name: "Diyarbakır Ekibimiz", region: "GÜNEYDOĞU", image: "/images/teams/diyarbakir.jpg" },
  { name: "Trabzon Ekibimiz", region: "KARADENİZ", image: "/images/teams/trabzon.jpg" },
  { name: "Üsküp Ekibimiz", region: "RUMELİ", image: "/images/teams/uskup.jpg" },
];

export const experienceLabels = {
  yok: "Hiç yok",
  baslangic: "Başlangıç",
  ileri: "Orta / İleri",
} as const;
