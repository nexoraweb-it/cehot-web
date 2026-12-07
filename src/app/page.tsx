import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Why } from "@/components/Why";
import { Teams } from "@/components/Teams";
import { Achievements } from "@/components/Achievements";
import { Membership } from "@/components/Membership";
import { Footer } from "@/components/Footer";
import { DESCRIPTION, SITE_URL } from "@/lib/seo";
import { site } from "@/lib/site";

// Arama motorları için yapılandırılmış veri (görünür arayüzü etkilemez).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "DanceGroup",
  "@id": `${SITE_URL}/#organization`,
  name: site.name,
  alternateName: site.fullName,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/icon-512.png`,
  image: `${SITE_URL}/icon-512.png`,
  description: DESCRIPTION,
  foundingDate: "2025",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Güngören Mah. Kanuni Sultan Süleyman Cad. İlkokul No: 10",
    postalCode: "34788",
    addressLocality: "Çekmeköy",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  sameAs: [site.instagram.url],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Why />
        <Teams />
        <Achievements />
        <Membership />
      </main>
      <Footer />
    </>
  );
}
