import React from 'react'
import products from "../assets/assets";
import Navbar from '../components/Navbar';
import Category from '../components/Category';
import About from '../components/About';
import Footer from '../components/Footer';
import Header from '../components/Header';


const Speakers = () => {
  return (
    <>
      <Navbar {...products.navbar} />
      <Header  {...products.header.heading2} />
      <Category {...products.categories} />

      <About {...products.about} />
      <Footer {...products.footer} />
    </>
  )
}

export default Speakers
