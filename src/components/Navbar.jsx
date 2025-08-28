import React, { useState } from "react";
import products from "../assets/assets";
import { Menu, X } from "lucide-react"; // lucide icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar__container">
        
        {/* Logo */}
        <div className="navbar__logo">
          <img src={products.navbar.logo} alt="Logo" />
        </div>

        {/* Desktop Menu */}
        <div className={`navbar__menu ${isOpen ? "navbar__menu--open" : ""}`}>
          {products.navbar.menuItems.map((item, idx) => (
            <p className="navbar__menu-item" key={idx}>
              {item}
            </p>
          ))}
        </div>

        {/* Cart + Hamburger */}
        <div className="navbar__actions">
          {/* Cart Icon */}
          <div className="navbar__cart">
            <img src={products.navbar.cart} alt="Cart" />
          </div>

          {/* Hamburger Menu */}
          <button
            className="navbar__toggle"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
