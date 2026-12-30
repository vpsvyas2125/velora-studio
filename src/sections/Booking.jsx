import { useEffect, useState } from "react";
import {
  CalendarDays,
  Clock,
  UserRound,
  Phone,
  MessageCircle,
  ArrowUpRight,
  ShoppingBag,
} from "lucide-react";

function Booking() {
  const [cart, setCart] = useState([]);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    notes: "",
  });

  const WHATSAPP_NUMBER = "919398770547";

  // Load and synchronise selected services
  useEffect(() => {
    const loadCart = () => {
      const savedCart = JSON.parse(
        localStorage.getItem("velora-cart") || "[]"
      );

      setCart(savedCart);
    };

    loadCart();

    window.addEventListener("velora-cart-updated", loadCart);

    return () => {
      window.removeEventListener("velora-cart-updated", loadCart);
    };
  }, []);

  // Calculate total price
  const grandTotal = cart.reduce(
    (sum, item) => sum + item.price,
    0
  );

  const formatPrice = (price) =>
    `₹${price.toLocaleString("en-IN")}`;

  const today = new Date();

  const minimumDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setCustomer((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // WhatsApp booking
  const handleBooking = (event) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Please select at least one service first.");
      return;
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      alert("Please enter a valid 10-digit Indian mobile number.");
      return;
    }

    const serviceDetails = cart
      .map(
        (item, index) =>
          `${index + 1}. ${item.name} - ${formatPrice(item.price)}`
      )
      .join("\n");

      const formattedDate = customer.date.split("-").reverse().join("/");
    const message = `
Hello VELORA STUDIO!

I would like to request an appointment.

CUSTOMER DETAILS
Name: ${customer.name}
Mobile: ${customer.phone}

SELECTED SERVICES
${serviceDetails}

NUMBER OF SERVICES: ${cart.length}

TOTAL AMOUNT: ${formatPrice(grandTotal)}

APPOINTMENT DETAILS
Date: ${formattedDate}
Time: ${customer.time}

Additional Requests:
${customer.notes || "None"}

Please confirm my appointment and availability.

Thank you!
`;

    const whatsappURL =
      `https://wa.me/${WHATSAPP_NUMBER}?text=` +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="booking-section" id="contact">

      <div className="booking-heading">

        <span className="section-eyebrow">
          YOUR NEXT EXPERIENCE
        </span>

        <h2>
          Make time
          <br />
          <span>for yourself.</span>
        </h2>

        <p>
          Choose your preferred appointment details.
          Our team will get in touch to confirm your visit.
        </p>

      </div>

      <div className="booking-layout">

        {/* CUSTOMER FORM */}

        <form
          className="booking-form"
          onSubmit={handleBooking}
        >

          <h3>Appointment Details</h3>

          <div className="booking-input-group">

            <label>Full Name</label>

            <div className="booking-input-wrapper">
              <UserRound size={17} />

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={customer.name}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="booking-input-group">

            <label>Mobile Number</label>

            <div className="booking-input-wrapper">
              <Phone size={17} />

              <input
                type="tel"
                name="phone"
                placeholder="10-digit mobile number"
                value={customer.phone}
                onChange={handleChange}
                pattern="[6-9][0-9]{9}"
                maxLength={10}
                required
              />
            </div>

          </div>

          <div className="booking-two-columns">

            <div className="booking-input-group">

              <label>Appointment Date</label>

              <div className="booking-input-wrapper">
                <CalendarDays size={17} />

                <input
                  type="date"
                  name="date"
                  min={minimumDate}
                  value={customer.date}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            <div className="booking-input-group">

              <label>Preferred Time</label>

              <div className="booking-input-wrapper">
                <Clock size={17} />

                <select
                  name="time"
                  value={customer.time}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select time</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="12:00 PM">12:00 PM</option>
                  <option value="01:00 PM">01:00 PM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                  <option value="06:00 PM">06:00 PM</option>
                  <option value="07:00 PM">07:00 PM</option>
                </select>
              </div>

            </div>

          </div>

          <div className="booking-input-group">

            <label>Additional Requests (Optional)</label>

            <textarea
              name="notes"
              placeholder="Tell us if you have any special requirements..."
              value={customer.notes}
              onChange={handleChange}
              rows="4"
            />

          </div>

          <button
            type="submit"
            className="booking-submit-button"
            disabled={cart.length === 0}
          >
            <MessageCircle size={19} />
            Confirm via WhatsApp
            <ArrowUpRight size={18} />
          </button>

          <p className="booking-disclaimer">
            Your appointment is subject to confirmation
            by the VELORA STUDIO team.
          </p>

        </form>

        {/* BOOKING SUMMARY */}

        <div className="booking-summary">

          <div className="booking-summary-heading">

            <div>
              <span className="section-eyebrow">
                YOUR PERSONAL EDIT
              </span>

              <h3>Booking Summary</h3>
            </div>

            <ShoppingBag size={23} />

          </div>

          {cart.length === 0 ? (

            <div className="booking-empty">
              <ShoppingBag size={35} />

              <p>Your selection is currently empty.</p>

              <a href="#all-services">
                Explore Services
              </a>
            </div>

          ) : (

            <>

              <div className="booking-summary-items">

                {cart.map((item) => (

                  <div
                    className="booking-summary-item"
                    key={item.id}
                  >

                    <div>
                      <h4>{item.name}</h4>

                      <span>Selected service</span>
                    </div>

                    <strong>
                      {formatPrice(item.price)}
                    </strong>

                  </div>

                ))}

              </div>

              <div className="booking-summary-footer">

                <div>
                  <span>Selected Services</span>
                  <strong>{cart.length}</strong>
                </div>

                <div className="booking-grand-total">
                  <span>Estimated Total</span>
                  <strong>{formatPrice(grandTotal)}</strong>
                </div>

              </div>

            </>

          )}

        </div>

      </div>

    </section>
  );
}

export default Booking;