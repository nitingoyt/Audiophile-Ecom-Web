import React from "react";

const About = ({ title, description, image }) => {
  return (
    <section className="about container">
      <div className="about__inner">
        <div
          className="about__content"
          data-aos="zoom-in-right"
          data-aos-duration="1000"
        >
          <h2 className="about__title">{title}</h2>
          <p className="about__description">{description}</p>
        </div>
        <div className="about__image-wrapper" data-aos="zoom-in-left"
          data-aos-duration="1000">
          <img src={image} alt="Best audio gear" />
        </div>
      </div>
    </section>
  );
};

export default About;
