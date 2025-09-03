import React from "react";
import products from "../assets/assets";
import Navbar from "../components/Navbar";
import Category from "../components/Category";
import About from "../components/About";
import Footer from "../components/Footer";
import Header from "../components/Header";
import HeadphonesCard from "../components/headphonesPage/HeadphonesCard";

const Headphones = () => {
  return (
    <>
      <Navbar {...products.navbar} />
      <Header {...products.header.heading1} />
      <HeadphonesCard {...products.headphones.item1} layout="normal"/>
      <HeadphonesCard {...products.headphones.item2} layout="flip" />
      <HeadphonesCard {...products.headphones.item3} />

      <Category {...products.categories} />

      <About {...products.about} />
      <Footer {...products.footer} />
    </>
  );
};

export default Headphones;
