import React from "react";

const ItemCard = ({
  name,
  description,
  image,
  newProduct,
  cta,
  layout = "normal",
}) => {
  // layout "normal" or "flip"
  return (
    <section className={`itemcard container ${layout}`}>
      <img
        src={image}
        alt={name}
        className="itemcard_image"
        data-aos="zoom-in-right"
        data-aos-duration="1000"
      />
      <div
        className="itemcard__content"
        data-aos="zoom-in-left"
        data-aos-duration="1000"
      >
        {newProduct && <p className="itemcard__new">New Product</p>}
        <h2>{name}</h2>
        <p>{description}</p>
        <button className="itemcard__cta">{cta}</button>
      </div>
    </section>
  );
};

export default ItemCard;
