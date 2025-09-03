import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = ({ logo, menuItems, cart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="header">
      <nav className="navbar container">
        <div className="navbar__container">
          <div className="navbar__logo">
            <img src={logo} onClick={() => navigate("/")} alt="Logo" />
          </div>

          {/* Desktop Menu */}
          <div className={`navbar__menu ${isOpen ? "navbar__menu--open" : ""}`}>
            {menuItems.map((item, idx) => (
              <p
                onClick={() => navigate(item)}
                className="navbar__menu-item"
                key={idx}
              >
                {item}
              </p>
            ))}
          </div>

          <div className="navbar__actions">
            <div className="navbar__cart">
              <img src={cart} alt="Cart" />
            </div>

            {/* Ham Menu */}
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
    </header>
  );
};

export default Navbar;
