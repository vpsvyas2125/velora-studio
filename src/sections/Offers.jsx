import { ArrowUpRight, Sparkles } from "lucide-react";

const offers = [
  {
    number: "01",
    label: "FIRST VISIT SPECIAL",
    title: "Your first visit.\nA little more special.",
    description:
      "Enjoy a complimentary hair consultation with your first salon service.",
    discount: "FREE",
    detail: "HAIR CONSULTATION",
  },
  {
    number: "02",
    label: "WEEKDAY INDULGENCE",
    title: "Make your weekdays\nfeel luxurious.",
    description:
      "Enjoy 15% off selected hair and skin services from Monday to Thursday.",
    discount: "15%",
    detail: "OFF SELECTED SERVICES",
  },
  {
    number: "03",
    label: "BRIDAL PRIVILEGE",
    title: "Your special day.\nYour perfect glow.",
    description:
      "Book a bridal consultation and discover our personalised beauty packages.",
    discount: "EXCLUSIVE",
    detail: "BRIDAL PACKAGES",
  },
];

function Offers() {
  return (
    <section className="offers-section" id="offers">

      <div className="offers-heading">
        <div>
          <span className="section-eyebrow">
            SOMETHING SPECIAL FOR YOU
          </span>

          <h2>
            A little luxury.
            <br />
            <em>A lovely offer.</em>
          </h2>
        </div>

        <p>
          Because looking and feeling your best should
          always come with a little extra joy.
        </p>
      </div>

      <div className="offers-grid">
        {offers.map((offer) => (
          <article className="offer-card" key={offer.number}>

            <div className="offer-top">
              <span>{offer.label}</span>
              <span className="offer-number">{offer.number}</span>
            </div>

            <div className="offer-icon">
              <Sparkles size={22} strokeWidth={1.4} />
            </div>

            <h3>
              {offer.title.split("\n").map((line, index) => (
                <span key={index}>
                  {line}
                  <br />
                </span>
              ))}
            </h3>

            <p className="offer-description">
              {offer.description}
            </p>

            <div className="offer-discount">
              <strong>{offer.discount}</strong>
              <span>{offer.detail}</span>
            </div>

            <a href="#contact" className="offer-button">
              CLAIM YOUR OFFER
              <ArrowUpRight size={18} />
            </a>

          </article>
        ))}
      </div>

      <p className="offers-note">
        * DEMONSTRATION OFFERS — SUBJECT TO AVAILABILITY AND FINAL SALON TERMS.
      </p>

    </section>
  );
}

export default Offers;