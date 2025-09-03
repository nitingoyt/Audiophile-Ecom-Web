import React from "react";
import products from "../assets/assets";
import Navbar from "../components/Navbar";
import Category from "../components/Category";
import About from "../components/About";
import Footer from "../components/Footer";
import Header from "../components/Header";
import ItemCard from "../components/headphonesPage/ItemCard";

const Headphones = () => {
  return (
    <>
      <Navbar {...products.navbar} />
      <Header {...products.header.heading1} />
      <ItemCard {...products.headphones.item1} layout="normal"/>
      <ItemCard {...products.headphones.item2} layout="flip" />
      <ItemCard {...products.headphones.item3} />

      <Category {...products.categories} />

      <About {...products.about} />
      <Footer {...products.footer} />
    </>
  );
};

export default Headphones;
