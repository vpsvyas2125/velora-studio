import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  ShoppingBag,
  Plus,
  X,
  Trash2,
  Clock,
} from "lucide-react";

import {
  servicesData,
  serviceCategories,
} from "../data/servicesData";

function AllServices() {
  const [activeCategory, setActiveCategory] = useState("all");

  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("velora-cart")) || [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  // Save cart and notify Booking component
  useEffect(() => {
    localStorage.setItem("velora-cart", JSON.stringify(cart));

    window.dispatchEvent(
      new Event("velora-cart-updated")
    );
  }, [cart]);

  // Filter services
  const filteredServices =
    activeCategory === "all"
      ? servicesData
      : servicesData.filter(
          (service) => service.category === activeCategory
        );

  // Add service only once
  const addToCart = (service) => {
    setCart((previousCart) => {
      const alreadyAdded = previousCart.some(
        (item) => item.id === service.id
      );

      if (alreadyAdded) return previousCart;

      return [...previousCart, service];
    });
  };

  // Remove service
  const removeFromCart = (id) => {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  };

  // Calculate total
  const grandTotal = cart.reduce(
    (total, item) => total + Number(item.price || 0),
    0
  );

  const formatPrice = (price) =>
    `₹${Number(price || 0).toLocaleString("en-IN")}`;

  return (
    <section className="all-services" id="all-services">

      {/* SECTION HEADING */}

      <div className="services-catalogue-heading">

        <div>
          <span className="section-eyebrow">
            THE VELORA MENU
          </span>

          <h2>
            Your beauty.
            <br />
            <span>Your choices.</span>
          </h2>
        </div>

        <p>
          Explore our thoughtfully curated salon experiences.
          Choose your favourites and create your perfect visit.
        </p>

        <button
          className="catalogue-cart-button"
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag size={20} />

          <span>My Cart</span>

          <span className="catalogue-cart-count">
            {cart.length}
          </span>
        </button>

      </div>

      {/* CATEGORY FILTERS */}

      <div className="service-filters">

        <button
          className={
            activeCategory === "all" ? "active" : ""
          }
          onClick={() => setActiveCategory("all")}
        >
          All Services
        </button>

        {serviceCategories.map((category) => (
          <button
            key={category.id}
            className={
              activeCategory === category.id ? "active" : ""
            }
            onClick={() => setActiveCategory(category.id)}
          >
            {category.name}
          </button>
        ))}

      </div>

      {/* SERVICE GRID */}

      <div className="service-catalogue-grid">

        {filteredServices.map((service, index) => {

          const cartItem = cart.find(
            (item) => item.id === service.id
          );

          return (
            <article
              className="catalogue-service-card"
              key={service.id}
            >

              <div className="catalogue-card-top">

                <span className="catalogue-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="catalogue-duration">
                  <Clock size={13} />
                  {service.duration}
                </span>

              </div>

              <div className="catalogue-card-content">

                <h3>{service.name}</h3>

                <p>{service.description}</p>

              </div>

              <div className="catalogue-card-bottom">

                <div>
                  <span className="price-label">
                    STARTING FROM
                  </span>

                  <strong>
                    {formatPrice(service.price)}
                  </strong>
                </div>

                <button
                  className={
                    cartItem
                      ? "catalogue-add-button added"
                      : "catalogue-add-button"
                  }
                  onClick={() => addToCart(service)}
                  aria-label={`Add ${service.name} to cart`}
                  disabled={Boolean(cartItem)}
                >
                  {cartItem ? (
                    <>
                      Added ✓
                    </>
                  ) : (
                    <>
                      Add
                      <Plus size={16} />
                    </>
                  )}
                </button>

              </div>

            </article>
          );
        })}

      </div>

      {/* EMPTY MESSAGE */}

      {filteredServices.length === 0 && (
        <p className="empty-services">
          No services found.
        </p>
      )}

      {/* CART DRAWER */}

      {cartOpen && (

        <div
          className="cart-overlay"
          onClick={() => setCartOpen(false)}
        >

          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >

            {/* CART HEADER */}

            <div className="cart-header">

              <div>
                <span className="section-eyebrow">
                  YOUR SELECTION
                </span>

                <h2>Booking Cart</h2>
              </div>

              <button
                className="cart-close-button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
              >
                <X size={22} />
              </button>

            </div>

            {/* EMPTY CART */}

            {cart.length === 0 ? (

              <div className="empty-cart">

                <ShoppingBag size={38} />

                <h3>Your cart is empty</h3>

                <p>
                  Explore our services and add your favourites.
                </p>

                <button
                  onClick={() => setCartOpen(false)}
                >
                  Explore Services
                </button>

              </div>

            ) : (

              <>

                {/* SELECTED SERVICES */}

                <div className="cart-items">

                  {cart.map((item) => (

                    <div
                      className="cart-item"
                      key={item.id}
                    >

                      <div className="cart-item-info">

                        <h3>{item.name}</h3>

                        <p>{item.duration}</p>

                        <strong>
                          {formatPrice(item.price)}
                        </strong>

                      </div>

                      <button
                        className="remove-cart-item"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        <Trash2 size={18} />
                      </button>

                    </div>

                  ))}

                </div>

                {/* CART SUMMARY */}

                <div className="cart-summary">

                  <div className="cart-summary-row">

                    <span>Selected services</span>

                    <strong>{cart.length}</strong>

                  </div>

                  <div className="cart-summary-total">

                    <span>Estimated Total</span>

                    <strong>
                      {formatPrice(grandTotal)}
                    </strong>

                  </div>

                  <p>
                    Final pricing and appointment availability
                    will be confirmed by our team.
                  </p>

                  <button
                    className="continue-booking-button"
                    onClick={() => {
                      setCartOpen(false);

                      document
                        .getElementById("contact")
                        ?.scrollIntoView({
                          behavior: "smooth",
                        });
                    }}
                  >
                    Continue to Booking

                    <ArrowUpRight size={18} />

                  </button>

                </div>

              </>

            )}

          </aside>

        </div>

      )}

    </section>
  );
}

export default AllServices;