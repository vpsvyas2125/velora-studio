import { ArrowUpRight } from "lucide-react";

import aboutImage from "../assets/images/about-salon.jpg";
import detailImage from "../assets/images/about-detail.jpg";

function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-container">

        {/* LEFT VISUAL COMPOSITION */}

        <div className="about-visual">

          <div className="about-main-image">
            <img src={aboutImage} alt="Velora Studio luxury salon interior" />

            <div className="about-image-caption">
              <span>01 / THE EXPERIENCE</span>
              <span>CRAFTED WITH CARE</span>
            </div>
          </div>

          <div className="about-detail-image">
            <img src={detailImage} alt="Professional salon hairstyling" />
          </div>

          <div className="about-experience-badge">
            <span className="badge-number">V.</span>
            <span>BEAUTY IS<br />PERSONAL</span>
          </div>

        </div>

        {/* RIGHT CONTENT */}

        <div className="about-content">

          <div className="about-eyebrow">
            <span />
            DISCOVER VELORA
          </div>

          <h2>
            More than
            <br />
            a salon.
            <br />
            <em>A feeling.</em>
          </h2>

          <p className="about-intro">
            Welcome to a space where beauty meets individuality
            and every detail is designed around you.
          </p>

          <p className="about-description">
            At VELORA STUDIO, we believe that looking good should
            feel effortless. Our approach combines professional
            artistry, personalised attention and an atmosphere
            that makes every visit special.
          </p>

          <p className="about-description">
            From everyday grooming to extraordinary transformations,
            we're here to bring out the version of you that feels
            most confident.
          </p>

          <a href="#services" className="about-discover">
            <span>DISCOVER OUR APPROACH</span>
            <span className="about-discover-icon">
              <ArrowUpRight size={19} />
            </span>
          </a>

          {/* STUDIO STATISTICS */}

          <div className="about-stats">

            <div className="about-stat">
              <h3>01</h3>
              <p>PERSONALISED<br />EXPERIENCE</p>
            </div>

            <div className="about-stat">
              <h3>100%</h3>
              <p>DEDICATED<br />ATTENTION</p>
            </div>

            <div className="about-stat">
              <h3>∞</h3>
              <p>WAYS TO<br />EXPRESS YOU</p>
            </div>

          </div>

        </div>

      </div>

      {/* BOTTOM BRAND STATEMENT */}

      <div className="about-bottom-line">
        <span>THE ART OF SELF EXPRESSION</span>
        <span>VELORA STUDIO — BEAUTY REDEFINED</span>
      </div>

    </section>
  );
}

export default About;