import bgHero from "../assets/bg-image.png";
import logo from "../assets/logo.svg";
import cart_logo from "../assets/icon-cart.svg"

const products = {
  navbar: {
    cart: cart_logo,
    logo: logo,
    menuItems: ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"],
  },
  
  Hero: {
    
    id: "NEW PRODUCT",
    name: "XX99 Mark II Headphones",
    category: "headphones",
    newProduct: true,
    description:
      "Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.",
    image: bgHero,
    price: 2999,
    cta: "See Product",
    link: "",
  },
};

export default products;
