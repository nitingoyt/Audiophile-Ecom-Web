import React from "react";

const Category = ({ items, arrowicon }) => {
  
  return (
    <section className="category container">
      <div className="category__inner">
        {items.map((item) => (
          <div
            key={item.id || item.title}
            className="category__card"
            data-aos="flip-right"
            data-aos-duration="1500"
          >
            <img
              src={item.image}
              alt={item.title}
              className="category__image"
            />

            <div className="category__content">
              <h2 className="category__title">{item.title}</h2>
              <a href={item.link} className="category__shop">
                <span>SHOP</span>
                <img src={arrowicon} alt="arrow icon" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
