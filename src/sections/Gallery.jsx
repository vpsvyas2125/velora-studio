import { ArrowUpRight } from "lucide-react";

import gallery1 from "../assets/images/gallery-1.jpg";
import gallery2 from "../assets/images/gallery-2.jpg";
import gallery3 from "../assets/images/gallery-3.jpg";
import gallery4 from "../assets/images/gallery-4.jpg";
import gallery5 from "../assets/images/gallery-5.jpg";
import gallery6 from "../assets/images/gallery-6.jpg";

const galleryImages = [
  { image: gallery1, title: "The Hair Edit", category: "HAIR ARTISTRY" },
  { image: gallery2, title: "Skin Reimagined", category: "SKIN & BEAUTY" },
  { image: gallery3, title: "The Modern Gentleman", category: "GROOMING" },
  { image: gallery4, title: "Bridal Elegance", category: "BRIDAL" },
  { image: gallery5, title: "A Touch of Luxury", category: "HAIR & STYLING" },
  { image: gallery6, title: "Beauty in Detail", category: "BEAUTY" },
];

function Gallery() {
  return (
    <section className="gallery-section" id="gallery">

      <div className="gallery-heading">
        <div>
          <span className="section-eyebrow">A GLIMPSE INTO VELORA</span>

          <h2>
            Beauty, captured
            <br />
            <em>in every detail.</em>
          </h2>
        </div>

        <p>
          Every look tells a story. Explore the artistry,
          creativity and little details that make every
          VELORA experience special.
        </p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((item, index) => (
          <div className={`gallery-card gallery-card-${index + 1}`} key={item.title}>

            <div className="gallery-image-wrap">
              <img src={item.image} alt={item.title} />

              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <ArrowUpRight size={22} />
              </div>
            </div>

          </div>
        ))}
      </div>

      <div className="gallery-bottom">
        <span>YOUR NEXT LOOK STARTS HERE.</span>

        <a href="#contact">
          BOOK YOUR VISIT
          <ArrowUpRight size={17} />
        </a>
      </div>

    </section>
  );
}

export default Gallery;