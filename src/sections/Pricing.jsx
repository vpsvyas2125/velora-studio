import { ArrowUpRight, Sparkles } from "lucide-react";

const packages = [
  {
    number: "01",
    name: "The Essential",
    subtitle: "A little care goes a long way.",
    price: "₹999",
    label: "EVERYDAY REFRESH",
    services: [
      "Haircut & Styling",
      "Basic Facial",
      "Eyebrow Threading",
    ],
    featured: false,
  },
  {
    number: "02",
    name: "The Signature",
    subtitle: "Your complete beauty refresh.",
    price: "₹2,499",
    label: "MOST LOVED",
    services: [
      "Premium Haircut & Styling",
      "Gold Facial",
      "Hair Spa",
      "Manicure",
      "Eyebrow Threading",
    ],
    featured: true,
  },
  {
    number: "03",
    name: "The Luxe",
    subtitle: "An elevated self-care experience.",
    price: "₹4,999",
    label: "ULTIMATE INDULGENCE",
    services: [
      "Advanced Hair Treatment",
      "Luxury Facial",
      "Premium Hair Spa",
      "Manicure & Pedicure",
      "Professional Grooming",
    ],
    featured: false,
  },
];

function Pricing() {
  return (
    <section className="pricing-section" id="pricing">

      <div className="pricing-heading">

        <div>
          <span className="section-eyebrow">
            THE VELORA EXPERIENCE
          </span>

          <h2>
            Beauty, beautifully
            <br />
            <span>priced.</span>
          </h2>
        </div>

        <p>
          Thoughtfully curated experiences designed
          to make you look good, feel confident and
          enjoy every moment.
        </p>

      </div>

      <div className="pricing-grid">

        {packages.map((pkg) => (

          <article
            className={`pricing-card ${
              pkg.featured ? "pricing-featured" : ""
            }`}
            key={pkg.number}
          >

            <div className="pricing-card-top">

              <span className="pricing-number">
                {pkg.number}
              </span>

              <span className="pricing-label">
                {pkg.label}
              </span>

            </div>

            {pkg.featured && (
              <div className="pricing-popular">
                <Sparkles size={14} />
                CLIENT FAVOURITE
              </div>
            )}

            <h3>{pkg.name}</h3>

            <p className="pricing-subtitle">
              {pkg.subtitle}
            </p>

            <div className="pricing-price">
              {pkg.price}
              <span> / package</span>
            </div>

            <div className="pricing-divider" />

            <span className="pricing-includes">
              PACKAGE INCLUDES
            </span>

            <ul>
              {pkg.services.map((service) => (
                <li key={service}>
                  <span>✦</span>
                  {service}
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              className="pricing-button"
            >
              Book This Package
              <ArrowUpRight size={18} />
            </a>

          </article>

        ))}

      </div>

      <p className="pricing-note">
        Package prices are illustrative. Final services and
        availability will be confirmed by our team.
      </p>

    </section>
  );
}

export default Pricing;