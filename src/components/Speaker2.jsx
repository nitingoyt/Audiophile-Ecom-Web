import React from "react";

const Speaker2 = ({ name, image, cta }) => {
  return (
    <section className="speaker2 container">
      <div className="speaker2__content">
        <h3>{name} </h3>
        <button className="speaker2__cta">{cta} </button>
      </div>
      <div className="speaker2__bgwrapper">
        <img src={image} alt="ZX7 Speaker" className="speaker2__image" />
      </div>
    </section>
  );
};

export default Speaker2;
