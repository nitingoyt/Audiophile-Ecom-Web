import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import products from "../assets/assets";
import Category from "../components/Category";
import Speaker1 from "../components/Speaker1";
import Speaker2 from "../components/Speaker2";

const Home = () => {
  4;

  return (
    <>
      <Navbar {...products.navbar} />

      <main>
        <Hero {...products.hero} />
        <Category {...products.categories} />
        <Speaker1 {...products.speakers.item1} />
        <Speaker2 {...products.speakers.item2} />
      </main>
      <footer></footer>
    </>
  );
};

export default Home;
