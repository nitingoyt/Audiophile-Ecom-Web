import React from "react";

const Speaker1 = ({ name, description, image, cta }) => {
  return (
    <section className="speaker container">
      <img src={image} alt="ZX9 Speaker" className="speaker__image" />
      <div className="speaker__content">
        <h2>{name} </h2>
        <p>{description}</p>
        <button className="speaker__cta">{cta} </button>
      </div>
    </section>
  );
};

export default Speaker1;
