import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Catalogue from "@/components/Catalogue";
import Vendus from "@/components/Vendus";
import Location from "@/components/Location";
import Estimation from "@/components/Estimation";
import Galerie from "@/components/Galerie";
import Importation from "@/components/Importation";
import Engagement from "@/components/Engagement";
import Testimonials from "@/components/Testimonials";
import DepotVente from "@/components/DepotVente";
import SearchCTA from "@/components/SearchCTA";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Catalogue />
        <Vendus />
        <Location />
        <Estimation />
        <Galerie />
        <Importation />
        <Engagement />
        <Testimonials />
        <DepotVente />
        <SearchCTA />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
