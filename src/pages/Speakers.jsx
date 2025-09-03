import React from 'react'
import products from "../assets/assets";
import Navbar from '../components/Navbar';
import Category from '../components/Category';
import About from '../components/About';
import Footer from '../components/Footer';
import Header from '../components/Header';
import ItemCard from '../components/headphonesPage/ItemCard';


const Speakers = () => {
  return (
    <>
      <Navbar {...products.navbar} />
      <Header  {...products.header.heading2} />
      <ItemCard {...products.speakers.item3} layout='flip'/>
      <ItemCard {...products.speakers.item4} />
      <Category {...products.categories} />

      <About {...products.about} />
      <Footer {...products.footer} />
    </>
  )
}

export default Speakers
