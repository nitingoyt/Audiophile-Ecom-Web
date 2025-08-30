import logo from "../assets/logo.svg";
import bgHero from "../assets/bg-image.png";
import bgHero_crop from "../assets/bg-image-crop.png";
import cart_logo from "../assets/icon-cart.svg";
import left_arrow from "../assets/left-arrow.svg";

// Category images
import headphonesImg from "../assets/products_logo1.svg";
import speakersImg from "../assets/products_logo2.svg";
import earphonesImg from "../assets/products_logo3.svg";

// Speakers images
import speaker1 from "../assets/image-speaker-zx9.png";
import speaker2 from "../assets/image-speaker-zx7.png";

const products = {
  navbar: {
    cart: cart_logo,
    logo: logo,
    menuItems: ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"],
  },

  hero: {
    id: "NEW PRODUCT",
    name: "XX99 Mark II Headphones",
    category: "headphones",
    newProduct: true,
    description:
      "Experience natural, lifelike audio and exceptional build quality made for the passionate music enthusiast.",
    image: bgHero,
    image2: bgHero_crop,
    price: 2999,
    cta: "See Product",
    link: "/product/xx99-mark-ii",
  },

  categories: {
    arrowicon: left_arrow,
    items: [
      {
        id: 1,
        title: "Headphones",
        image: headphonesImg,
        link: "/headphones",
      },
      {
        id: 2,
        title: "Speakers",
        image: speakersImg,
        link: "/speakers",
      },
      {
        id: 3,
        title: "Earphones",
        image: earphonesImg,
        link: "/earphones",
      },
    ],
  },

  speakers: {
    item1: {
      id: "ZX9",
      name: "ZX9 spkears",
      category: "headphones",
      description:
        "Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.",
      image: speaker1,
      price: 2999,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
    item2: {
      id: "ZX7",
      name: "ZX7 spkears",
      category: "headphones",
      description:
        "Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.",
      image: speaker2,
      price: 2999,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },

  },
};

export default products;
