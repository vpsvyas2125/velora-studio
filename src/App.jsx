import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";

import Loader from "./components/Loader";
import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Services from "./sections/Services";
import AllServices from "./sections/AllServices";
import Booking from "./sections/Booking";
import Pricing from "./sections/Pricing";
import Gallery from "./sections/Gallery";
import Team from "./sections/Team";
import Offers from "./sections/Offers";
import Testimonials from "./sections/Testimonials";
import Location from "./sections/Location";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader key="loader" />}
      </AnimatePresence>

      {!loading && (
  <>
    <Navbar />

    <main>
      <Hero />
      <About />
      <Services />
      <AllServices />
      <Booking />
      <Pricing />
      <Gallery />
      <Team />
      <Offers />
      <Testimonials />
      <Location />
    </main>
    <Footer />
  </>
)}
    </>
  );
}

export default App;