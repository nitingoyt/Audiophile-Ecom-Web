import React from "react";

const Speaker2 = ({ name, image, cta }) => {
  return (
    <section
      className="speaker2 container"
      data-aos="fade-up"
      data-aos-duration='1000'
    >
      <div className="speaker2__box">
        <div className="speaker2__bgwrapper">
          <img src={image} alt={name} className="speaker2__image" />
        </div>
        <div className="speaker2__content">
          <h3>{name}</h3>
          <button className="speaker2__cta">{cta}</button>
        </div>
      </div>
    </section>
  );
};

export default Speaker2;
