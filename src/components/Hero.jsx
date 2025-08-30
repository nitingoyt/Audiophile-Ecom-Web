import React from "react";

const Hero = ({ id, name, description, cta, image }) => {
  return (
    <section className="hero">
      <div className="hero__inner container">
        <div className="hero__content">
          <p className="hero__id">{id}</p>
          <h1 className="hero__title">{name}</h1>
          <p className="hero__desc">{description}</p>
          <button className="primary-btn hero__cta">{cta}</button>
        </div>
      </div>
      <div className="hero__bg-wrapper">
        <img src={image} alt="hero" className="hero__bg" />
      </div>
    </section>
  );
};

export default Hero;
