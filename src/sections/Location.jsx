import {
  MapPin,
  Clock,
  Phone,
  ArrowUpRight,
  Navigation,
} from "lucide-react";

const openingHours = [
  { day: "Monday – Friday", time: "09:30 AM – 08:30 PM" },
  { day: "Saturday", time: "09:00 AM – 09:00 PM" },
  { day: "Sunday", time: "10:00 AM – 07:00 PM" },
];

function Location() {
  return (
    <section className="location-section" id="location">

      <div className="location-heading">
        <span className="section-eyebrow">
          WE'RE CLOSER THAN YOU THINK
        </span>

        <h2>
          Your next beauty
          <br />
          <em>destination.</em>
        </h2>

        <p>
          A little time for yourself, a beautiful space
          to unwind. We'd love to welcome you to VELORA.
        </p>
      </div>

      <div className="location-content">

        {/* ADDRESS */}

        <div className="location-info">

          <div className="location-block">
            <div className="location-icon">
              <MapPin size={21} />
            </div>

            <div>
              <span>FIND OUR STUDIO</span>
              <h3>Visit VELORA STUDIO</h3>

              <p>
                123, Luxury Avenue,
                <br />
                Anna Nagar, Chennai,
                <br />
                Tamil Nadu – 600040, India
              </p>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Anna+Nagar+Chennai"
                target="_blank"
                rel="noreferrer"
              >
                GET DIRECTIONS
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="location-divider" />

          {/* OPENING HOURS */}

          <div className="location-block">
            <div className="location-icon">
              <Clock size={21} />
            </div>

            <div className="location-hours">
              <span>WHEN TO VISIT</span>
              <h3>Opening Hours</h3>

              {openingHours.map((item) => (
                <div className="hours-row" key={item.day}>
                  <span>{item.day}</span>
                  <strong>{item.time}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="location-divider" />

          {/* CONTACT */}

          <div className="location-block">
            <div className="location-icon">
              <Phone size={21} />
            </div>

            <div>
              <span>LET'S CONNECT</span>
              <h3>Have a question?</h3>

              <p>
                Speak with our team for appointments,
                services and enquiries.
              </p>

              <a href="tel:+919398770547">
                CALL THE STUDIO
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

        </div>

        {/* MAP VISUAL */}

        <div className="location-map">
          <iframe
            title="VELORA STUDIO location"
            src="https://maps.google.com/maps?q=Anna%20Nagar%2C%20Chennai&t=&z=14&ie=UTF8&iwloc=&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />

          <div className="map-label">
            <div className="map-label-icon">
              <Navigation size={18} />
            </div>

            <div>
              <strong>VELORA STUDIO</strong>
              <span>ANNA NAGAR, CHENNAI</span>
            </div>
          </div>
        </div>

      </div>

    </section>
  );
}

export default Location;