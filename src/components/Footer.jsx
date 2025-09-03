import React from "react";

const Footer = ({ logo, description, menuItems, socialLinks, copyright }) => {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        {/* Row 1: logo + nav */}
        <div className="footer__logo">
          <img src={logo} alt="Audiophile" />
        </div>

        <div className="footer__center">
          <ul className="footer__menu">
            {menuItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </div>

        {/* Row 2: description */}
        <p className="footer__description">{description}</p>

        {/* Row 3: copyright + socials */}
        <p className="footer__copyright">{copyright}</p>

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
