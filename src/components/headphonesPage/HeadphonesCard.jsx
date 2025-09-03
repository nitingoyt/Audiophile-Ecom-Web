import React from "react";

const HeadphonesCard = ({ name, description, image, newProduct, cta, layout = "normal" }) => {
  // layout can be "normal" or "flip"
  return (
    <section className={`headphones container ${layout}`}>
      <img src={image} alt={name} className="headphones_image" />
      <div className="headphones__content">
        {newProduct && <p className="headphones__new">New Product</p>}
        <h2>{name}</h2>
        <p>{description}</p>
        <button className="headphones__cta">{cta}</button>
      </div>
    </section>
  );
};

export default HeadphonesCard;
