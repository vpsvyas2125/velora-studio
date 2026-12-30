import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";
import { FaInstagram } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", href: "#home", number: "01" },
    { name: "About", href: "#about", number: "02" },
    { name: "Services", href: "#services", number: "03" },
    { name: "Pricing", href: "#pricing", number: "04" },
    { name: "Gallery", href: "#gallery", number: "05" },
    { name: "Contact", href: "#contact", number: "06" },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

        {/* BRAND */}
        <a href="#home" className="nav-brand" onClick={closeMenu}>
          <div className="brand-symbol">V</div>

          <div className="brand-text">
            <span>VELORA</span>
            <small>STUDIO</small>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="nav-capsule">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="nav-link"
            >
              {link.name}
            </a>
          ))}

        </nav>

        {/* RIGHT ACTIONS */}
<div className="nav-actions">

  <a
  href="https://www.instagram.com/"
  target="_blank"
  rel="noreferrer"
  className="nav-instagram"
  aria-label="Instagram"
>
  <FaInstagram size={21} />
</a>

  <a href="#contact" className="nav-book">
    <span>BOOK YOUR VISIT</span>
    <ArrowUpRight size={17} />
  </a>

</div>

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

      </header>

      {/* MOBILE FULLSCREEN MENU */}
      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>

        <div className="mobile-menu-top">
          <span>EXPLORE VELORA</span>
          <span>MENU / 01</span>
        </div>

        <nav className="mobile-nav-links">

          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className="mobile-nav-link"
            >
              <span className="mobile-nav-number">
                {link.number}
              </span>

              <span className="mobile-nav-name">
                {link.name}
              </span>

              <ArrowUpRight size={20} />
            </a>
          ))}

        </nav>

        <div className="mobile-menu-bottom">

          <div>
            <span>YOUR MOMENT. YOUR STYLE.</span>
            <p>Beauty. Confidence. Elegance.</p>
          </div>

          <a href="#contact" onClick={closeMenu}>
            BOOK AN APPOINTMENT
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </>
  );
}

export default Navbar;