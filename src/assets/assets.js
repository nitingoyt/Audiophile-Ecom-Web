import logo from "../assets/logo.svg";
import bgHero from "../assets/bg-image.png";
import bgHero_crop from "../assets/bg-image-crop.png";
import cart_logo from "../assets/icon-cart.svg";
import left_arrow from "../assets/left-arrow.svg";
import aboutImage from "../assets/image-best-gear.png";
import facebookIcon from "../assets/uil_facebook.svg";
import twitterIcon from "../assets/uil_twitter.svg";
import instagramIcon from "../assets/uil_instagram.svg";

// Category images
import headphonesImg from "../assets/products_logo1.svg";
import speakersImg from "../assets/products_logo2.svg";
import earphonesImg from "../assets/products_logo3.svg";

// Speakers images
import speaker1 from "../assets/image-speaker-zx9.png";
import speaker2 from "../assets/image-speaker-zx7.png";
import speaker3 from "../assets/image-zx9.png";
import speaker4 from "../assets/image-zx7.png";

// Earphones images
import earphone1 from "../assets/image-earphones-yx1.png";

// headphones images
import headphones1 from "../assets/image-xx99-mark-two.png";
import headphones2 from "../assets/image-xx99-mark-one.png";
import headphones3 from "../assets/image-xx59.png";

const products = {
  navbar: {
    cart: cart_logo,
    logo: logo,
    menuItems: ["home", "headphones", "speakers", "earphones"],
  },

  header: {
    heading1: {
      title: "Headphones",
    },
    heading2: {
      title: "Speakers",
    },
    heading3: {
      title: "Earphones",
    },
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
    item3: {
      id: "ZX9",
      name: "ZX9 spkears",
      category: "speakers",
      description:
        "Upgrade your sound system with the all new ZX9 active speaker. It’s a bookshelf speaker system that offers truly wireless connectivity -- creating new possibilities for more pleasing and practical audio setups.",
      image: speaker3,
      price: 2999,
      newProduct: true,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
    item4: {
      id: "ZX7",
      name: "ZX7 spkears",
      category: "speakers",
      description:
        "Stream high quality sound wirelessly with minimal to no loss. The ZX7 speaker uses high-end audiophile components that represents the top of the line powered speakers for home or studio use.",
      image: speaker4,
      price: 2999,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
  },
  headphones: {
    item1: {
      id: "1",
      name: "XX99 MARK II HEADPHONES",
      category: "headphones",
      description:
        "The new XX99 Mark II headphones is the pinnacle of pristine audio. It redefines your premium headphone experience by reproducing the balanced depth and precision of studio-quality sound.",
      image: headphones1,
      price: 2999,
      newProduct: true,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
    item2: {
      id: "2",
      name: "XX99 MARK I HEADPHONES",
      category: "headphones",
      description:
        "As the gold standard for headphones, the classic XX99 Mark I offers detailed and accurate audio reproduction for audiophiles, mixing engineers, and music aficionados alike in studios and on the go.",
      image: headphones2,
      price: 2999,
      newProduct: false,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
    item3: {
      id: "3",
      name: "XX59 HEADPHONES",
      category: "headphones",
      description:
        "Enjoy your audio almost anywhere and customize it to your specific tastes with the XX59 headphones. The stylish yet durable versatile wireless headset is a brilliant companion at home or on the move.",
      image: headphones3,
      price: 2999,
      newProduct: false,
      cta: "See Product",
      link: "/product/xx99-mark-ii",
    },
  },
  earphones: {
    item1: {
      id: "YX1",
      name: "YX1 Earphones",
      category: "earphones",
      description: "",
      image: earphone1,
      price: 2999,
      cta: "See Product",
      link: "",
    },
  },
  about: {
    title: "Bringing you the best audio gear",
    description:
      "Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.",
    image: aboutImage,
  },
  footer: {
    logo: logo,
    description:
      "Audiophile is an all in one stop to fulfill your audio needs. We're a small team of music lovers and sound specialists who are devoted to helping you get the most out of personal audio. Come and visit our demo facility - we’re open 7 days a week.",
    menuItems: ["HOME", "HEADPHONES", "SPEAKERS", "EARPHONES"],
    socialLinks: [
      { id: "facebook", icon: facebookIcon, url: "https://facebook.com" },
      { id: "twitter", icon: twitterIcon, url: "https://twitter.com" },
      { id: "instagram", icon: instagramIcon, url: "https://instagram.com" },
    ],
    copyright: "Copyright 2023. All Rights Reserved",
  },
};

export default products;
