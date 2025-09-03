import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import products from "../assets/assets";
import Category from "../components/Category";
import Speaker1 from "../components/Speaker1";
import Speaker2 from "../components/Speaker2";
import EarphonesSection from "../components/EarphonesSection";
import About from "../components/About";
import Footer from "../components/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import Lenis from "lenis";

const Home = () => {
  const lenis = new Lenis();

  // Synchronize Lenis scrolling with GSAP's ScrollTrigger plugin
  lenis.on("scroll", ScrollTrigger.update);

  // Add Lenis's requestAnimationFrame (raf) method to GSAP's ticker
  // This ensures Lenis's smooth scroll animation updates on each GSAP tick
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000); // Convert time from seconds to milliseconds
  });

  // Disable lag smoothing in GSAP to prevent any delay in scroll animations
  gsap.ticker.lagSmoothing(0);

  return (
    <div className="px-10 lg:px-0">
      <Navbar {...products.navbar} />

      <main>
        <Hero {...products.hero} />
        <Category {...products.categories} />
        <Speaker1 {...products.speakers.item1} />
        <Speaker2 {...products.speakers.item2} />
        <EarphonesSection {...products.earphones.item1} />
        <About {...products.about} />
      </main>
      <Footer {...products.footer} />
    </div>
  );
};

export default Home;
