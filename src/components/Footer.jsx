import React from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Footer = ({ logo, description, menuItems, socialLinks, copyright }) => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer__inner container">
        <div onClick={() => navigate("/")} className="footer__logo">
          <img src={logo} alt="Audiophile" />
        </div>

        {/* Menu */}
        <div className="footer__center">
          <ul className="footer__menu">
            {menuItems.map((item, i) => {
              const path =
                item.toLowerCase() === "home" ? "/" : `/${item.toLowerCase()}`;
              return (
                <li key={i}>
                  <NavLink
                    to={path}
                    onClick={() => window.scrollTo(0, 0)}
                    className={({ isActive }) =>
                      `footer__menu-item ${isActive ? "active" : ""}`
                    }
                  >
                    {item}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
        <p className="footer__description">{description}</p>

        <p className="footer__copyright">{copyright}</p>

        {/* Socials */}
        <div className="footer__socials">
          {socialLinks.map((link) => (
            <a key={link.id} href={link.url}>
              <img src={link.icon} alt={link.id} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
