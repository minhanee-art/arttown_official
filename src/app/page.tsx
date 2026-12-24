import Contact from "@/components/Contact";
import Curriculum from "@/components/Curriculum";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Philosophy from "@/components/Philosophy";
import PromoVideo from "@/components/PromoVideo";
import Reviews from "@/components/Reviews";
import Sns from "@/components/Sns";
import Stats from "@/components/Stats";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Stats />
        <PromoVideo />
        <Philosophy />
        <Curriculum />
        {/* Gallery: 작품 이미지 추가 후 활성화 예정 (components/Gallery.tsx) */}
        <Sns />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
