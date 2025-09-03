import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = ({ logo, menuItems, cart }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="header">
      <nav className="navbar container">
        <div className="navbar__container">
          <div className="navbar__logo" onClick={() => navigate("/")}>
            <img src={logo} alt="Logo" />
          </div>

          {/* Desktop + Mobile Menu*/}
          <div className={`navbar__menu ${isOpen ? "navbar__menu--open" : ""}`}>
            {menuItems.map((item, idx) => {
              const path = item === "home" ? "/" : `/${item.toLowerCase()}`;
              return (
                <NavLink
                  key={idx}
                  to={path}
                  className={({ isActive }) =>
                    `navbar__menu-item ${isActive ? "active" : ""}`
                  }
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </NavLink>
              );
            })}
          </div>

          {/* Actions */}
          <div className="navbar__actions">
            <div className="navbar__cart">
              <img src={cart} alt="Cart" />
            </div>

            {/* Hamburger */}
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
