import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import products from "../assets/assets";
import Category from "../components/Category";
import Speaker1 from "../components/Speaker1";
import Speaker2 from "../components/Speaker2";
import EarphonesSection from "../components/EarphonesSection";
import About from "../components/About";
import Footer from "../components/Footer";

const Home = () => {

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
