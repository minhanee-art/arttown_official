import Contact from "@/components/Contact";
import Curriculum from "@/components/Curriculum";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Nav from "@/components/Nav";
import Philosophy from "@/components/Philosophy";
import PromoVideo from "@/components/PromoVideo";
import Sns from "@/components/Sns";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <PromoVideo />
        <Philosophy />
        <Curriculum />
        <Gallery />
        <Sns />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
