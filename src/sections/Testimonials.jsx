import { Star, Quote, ArrowUpRight } from "lucide-react";

const testimonials = [
  {
    name: "Priya Sharma",
    location: "CHENNAI",
    service: "HAIR STYLING",
    review:
      "Absolutely loved my experience at VELORA. The attention to detail was incredible, and my hair turned out even better than I imagined.",
  },
  {
    name: "Rahul Verma",
    location: "BENGALURU",
    service: "MEN'S GROOMING",
    review:
      "Finally found a place that understands personal style. Professional service, welcoming atmosphere and a fantastic overall experience.",
  },
  {
    name: "Ananya Reddy",
    location: "HYDERABAD",
    service: "SKIN & FACIAL",
    review:
      "The entire experience felt so relaxing and luxurious. The team was wonderful, and I absolutely loved the results.",
  },
];

function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">

      <div className="testimonials-heading">
        <span className="section-eyebrow">
          KIND WORDS, BEAUTIFUL EXPERIENCES
        </span>

        <h2>
          Don't just take
          <br />
          <em>our word for it.</em>
        </h2>

        <p>
          Every smile tells a story. Here's what our
          guests have to say about their VELORA experience.
        </p>
      </div>

      <div className="testimonials-grid">
        {testimonials.map((item) => (
          <article className="testimonial-card" key={item.name}>

            <div className="testimonial-top">
              <Quote size={30} strokeWidth={1.3} />

              <div className="testimonial-stars">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={14}
                    fill="currentColor"
                    strokeWidth={1}
                  />
                ))}
              </div>
            </div>

            <p className="testimonial-review">
              "{item.review}"
            </p>

            <div className="testimonial-service">
              {item.service}
            </div>

            <div className="testimonial-author">
              <div className="testimonial-avatar">
                {item.name.charAt(0)}
              </div>

              <div>
                <h3>{item.name}</h3>
                <span>{item.location}</span>
              </div>

              <ArrowUpRight size={19} className="testimonial-arrow" />
            </div>

          </article>
        ))}
      </div>

      <div className="testimonials-bottom">
        <span>YOUR EXPERIENCE COULD BE OUR NEXT STORY.</span>

        <a href="#contact">
          EXPERIENCE VELORA
          <ArrowUpRight size={17} />
        </a>
      </div>

    </section>
  );
}

export default Testimonials;