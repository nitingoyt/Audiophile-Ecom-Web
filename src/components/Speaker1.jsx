import React from "react";

const Speaker1 = ({ name, description, image, cta }) => {
  return (
    <section className="speaker container">
      <div className="speaker__box">
        <img
          src={image}
          alt={name}
          className="speaker__image"
          data-aos="fade-right"
          data-aos-duration="1000"
        />
        <div className="speaker__content" data-aos="fade-left"
          data-aos-duration="1000">
          <h2>{name}</h2>
          <p>{description}</p>
          <button className="speaker__cta">{cta}</button>
        </div>
      </div>
    </section>
  );
};

export default Speaker1;
