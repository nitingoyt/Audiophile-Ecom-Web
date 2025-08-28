import React from "react";
import products from "../assets/assets";
// import './Navbar.scss'

const Navbar = () => {
  return (
    <nav className="nav ">
      <div className="container">
        <div>
          <img src={products.navbar.logo} alt="" />
        </div>
        <div className="">
          {products.navbar.menuItems.map((item, idx) => (
            <p key={idx}>{item}</p>
          ))}
        </div>
        <div>
          <img src={products.navbar.cart} alt="" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
