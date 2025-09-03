import React from "react";

const EarphonesSection = ({ name, cta, image }) => {
  return (
    <section className="home-earphones container ">
      <div className="home-earphones__inner">
        <div className="home-earphones__image-wrapper">
          <img src={image} alt={name} className="home-earphones__image" />
        </div>
        <div className="home-earphones__content">
          <h3 className="home-earphones__title">{name}</h3>
          <button className="home-earphones__cta">{cta}</button>
        </div>
      </div>
    </section>
  );
};

export default EarphonesSection;
