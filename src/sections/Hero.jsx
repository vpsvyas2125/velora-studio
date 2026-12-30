import { ArrowDown, ArrowUpRight } from "lucide-react";
import heroImage from "../assets/images/hero-salon.jpg";

function Hero() {
  return (
    <section className="hero" id="home">

      <div
        className="hero-background"
        style={{ backgroundImage: `url(${heroImage})` }}
      />

      <div className="hero-overlay" />

      <div className="hero-side-label">
        <span>VELORA STUDIO</span>
        <span>EST. 2026</span>
      </div>

      <div className="hero-content">

        <div className="hero-eyebrow">
          <span />
          YOUR BEAUTY DESTINATION
        </div>

        <h1>
          Beauty is an
          <br />
          <em>Art.</em> Make it
          <br />
          Yours.
        </h1>

        <p className="hero-description">
          Discover a world where expert artistry meets
          effortless elegance. Your transformation begins here.
        </p>

        <div className="hero-buttons">

          <a href="#contact" className="hero-primary-btn">
            BOOK YOUR APPOINTMENT
            <ArrowUpRight size={18} />
          </a>

          <a href="#services" className="hero-secondary-btn">
            EXPLORE SERVICES
            <ArrowDown size={16} />
          </a>

        </div>

      </div>

      <div className="hero-bottom">

        <span>BEAUTY. CONFIDENCE. ELEGANCE.</span>

        <div className="hero-scroll">
          <span>SCROLL TO EXPLORE</span>
          <div />
        </div>

        

      </div>

    </section>
  );
}

export default Hero;