import {
  ArrowUpRight,
  Phone,
  Mail,
  MapPin,
  ArrowUp,
} from "lucide-react";

import { FaInstagram, FaFacebookF } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer-section">

      <div className="footer-top">

        {/* BRAND */}

        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            <span className="footer-monogram">V</span>

            <span>
              VELORA
              <small>STUDIO</small>
            </span>
          </a>

          <p>
            Beauty is personal. Confidence is timeless.
            Discover a space where artistry meets elegance.
          </p>

          <div className="footer-socials">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FaInstagram size={17} />
            </a>

            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook">
              <FaFacebookF size={15} />
            </a>
          </div>
        </div>

        {/* QUICK LINKS */}

        <div className="footer-column">
          <h3>EXPLORE</h3>

          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#pricing">Pricing</a>
          <a href="#gallery">Gallery</a>
        </div>

        {/* SERVICES */}

        <div className="footer-column">
          <h3>OUR SERVICES</h3>

          <a href="#all-services">Hair & Styling</a>
          <a href="#all-services">Skin & Facial</a>
          <a href="#all-services">Men's Grooming</a>
          <a href="#all-services">Bridal Beauty</a>
          <a href="#all-services">Premium Treatments</a>
        </div>

        {/* CONTACT */}

        <div className="footer-column footer-contact">
          <h3>GET IN TOUCH</h3>

          <a href="tel:+919398770547">
            <Phone size={15} />
            +91 93987 70547
          </a>

          <a href="mailto:vpsvyas2125@gmail.com.com">
            <Mail size={15} />
            vpsvyas2125@gmail.com
          </a>

          <a href="#location">
            <MapPin size={15} />
            Anna Nagar, Chennai
          </a>
        </div>

      </div>

      {/* FOOTER CTA */}

      <div className="footer-cta">
        <span>READY FOR A LITTLE TRANSFORMATION?</span>

        <a href="#contact">
          BOOK YOUR APPOINTMENT
          <ArrowUpRight size={20} />
        </a>
      </div>

      {/* FOOTER BOTTOM */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} VELORA STUDIO.
          ALL RIGHTS RESERVED.
        </p>

        <span>CRAFTED WITH ELEGANCE.</span>

      </div>

    </footer>
  );
}

export default Footer;