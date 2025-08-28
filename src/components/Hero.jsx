import React from 'react'
import products from '../assets/assets'

const Hero = () => {
  return (
    <section className="hero ">
      <div className="hero__inner container">
        <img src={products.Hero.image} alt="hero" className="hero__img" />

        <div className="hero__content">
          <p className="hero__id">{products.Hero.id}</p>
          <h1 className="hero__title">{products.Hero.name}</h1>
          <h2 className="hero__desc">{products.Hero.description}</h2>
          <button className="primary-btn hero__cta">{products.Hero.cta}</button>
        </div>
      </div>
    </section>
  )
}

export default Hero
