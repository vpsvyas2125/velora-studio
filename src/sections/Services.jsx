import { ArrowUpRight } from "lucide-react";

import hairImage from "../assets/images/service-hair.jpg";
import facialImage from "../assets/images/service-facial.jpg";
import groomingImage from "../assets/images/service-grooming.jpg";
import bridalImage from "../assets/images/service-bridal.jpg";

const services = [
  {
    number: "01",
    title: "Hair Artistry",
    description:
      "From precision cuts to beautiful transformations, discover hair services designed around your individuality.",
    image: hairImage,
    label: "HAIR & STYLING",
  },
  {
    number: "02",
    title: "Skin Rituals",
    description:
      "Rejuvenating facials and personalised skin treatments for a naturally radiant appearance.",
    image: facialImage,
    label: "SKIN & FACIAL",
  },
  {
    number: "03",
    title: "The Grooming Edit",
    description:
      "Thoughtful grooming experiences that bring together comfort, precision and style.",
    image: groomingImage,
    label: "GROOMING",
  },
  {
    number: "04",
    title: "Bridal Elegance",
    description:
      "Beautifully curated makeup and styling experiences for life's most memorable occasions.",
    image: bridalImage,
    label: "BRIDAL & OCCASIONS",
  },
];

function Services() {
  return (
    <section className="services-section" id="services">

      <div className="services-header">

        <div>
          <div className="services-eyebrow">
            <span />
            THE VELORA EXPERIENCE
          </div>

          <h2>
            Designed for
            <br />
            <em>your beauty.</em>
          </h2>
        </div>

        <p className="services-header-description">
          Every detail matters. Explore our carefully curated
          experiences, created to make you feel confident,
          refreshed and entirely yourself.
        </p>

      </div>

      <div className="services-grid">

        {services.map((service, index) => (

          <article
            className={`service-card service-card-${index + 1}`}
            key={service.number}
          >

            <div className="service-image">

              <img
                src={service.image}
                alt={service.title}
              />

              <span className="service-number">
                {service.number}
              </span>

              <span className="service-category">
                {service.label}
              </span>

              <a
                href="#pricing"
                className="service-arrow"
                aria-label={`Explore ${service.title}`}
              >
                <ArrowUpRight size={21} />
              </a>

            </div>

            <div className="service-information">

              <div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>

              <span className="service-index">
                V / {service.number}
              </span>

            </div>

          </article>

        ))}

      </div>

      <div className="services-footer">

        <span>YOUR STYLE. YOUR STORY.</span>


      </div>

    </section>
  );
}

export default Services;