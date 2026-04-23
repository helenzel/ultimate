import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import FeatureCards from "./components/FeatureCards.jsx";
import Services from "./components/Services.jsx";
import Pricing from "./components/Pricing.jsx";
import Gallery from "./components/Gallery.jsx";
import Testimonials from "./components/Testimonials.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import Reveal from "./components/Reveal.jsx";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Reveal delay={80}>
          <FeatureCards />
        </Reveal>
        <Reveal delay={80}>
          <Services />
        </Reveal>
        <Reveal delay={80}>
          <Pricing />
        </Reveal>
        <Reveal delay={80}>
          <Gallery />
        </Reveal>
        <Reveal delay={80}>
          <Testimonials />
        </Reveal>
        <Reveal delay={80}>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
