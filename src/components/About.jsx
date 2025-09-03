import React from "react";

const About = ({ title, description, image }) => {
  return (
    <section className="about container">
      <div className="about__inner">
        <div className="about__content">
          <h2 className="about__title">{title}</h2>
          <p className="about__description">{description}</p>
        </div>
        <div className="about__image-wrapper">
          <img src={image} alt="Best audio gear" />
        </div>
      </div>
    </section>
  );
};

export default About;
