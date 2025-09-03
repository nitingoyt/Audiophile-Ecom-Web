import React from "react";

const EarphonesSection = ({ name, cta, image }) => {
  return (
    <section className="home-earphones container ">
      <div className="home-earphones__inner" >
        <div className="home-earphones__image-wrapper" data-aos="fade-right"
          data-aos-duration="1000">
          <img src={image} alt={name} className="home-earphones__image" />
        </div>
        <div className="home-earphones__content" data-aos="fade-left"
          data-aos-duration="1000">
          <h3 className="home-earphones__title">{name}</h3>
          <button className="home-earphones__cta">{cta}</button>
        </div>
      </div>
    </section>
  );
};

export default EarphonesSection;
