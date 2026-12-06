import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Why } from "@/components/Why";
import { Teams } from "@/components/Teams";
import { Achievements } from "@/components/Achievements";
import { Membership } from "@/components/Membership";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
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
