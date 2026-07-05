import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedHotels from "../components/FeaturedHotels";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";
import PopularDestinations from "../components/PopularDestinations";
import Stats from "../components/Stats";

const Home = () => {
  return (
    <>
  <Navbar />
  <Hero />
  <Stats />
  <FeaturedHotels />
  <PopularDestinations />
  <WhyChooseUs />
  <Testimonials />
  <Newsletter />
  <Footer />
</>
  );
};

export default Home;
