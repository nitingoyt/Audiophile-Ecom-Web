import React from 'react'
import products from '../assets/assets'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import EarphonesSection from '../components/EarphonesSection'
import Category from '../components/Category'
import About from '../components/About'
import Footer from '../components/Footer'

const Earphones = () => {
  return (
    <>
      <Navbar {...products.navbar} />
      <Header {...products.header.heading3} />
      <EarphonesSection {...products.earphones.item1} />

      <Category {...products.categories} />

      <About {...products.about} />
      <Footer {...products.footer} />
    </>
  )
}

export default Earphones
