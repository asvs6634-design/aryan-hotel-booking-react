import { motion } from "framer-motion";
import { FaHotel, FaUsers, FaGlobe, FaAward } from "react-icons/fa";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const About = () => {
  const stats = [
    { icon: <FaHotel />, number: "500+", label: "Luxury Hotels" },
    { icon: <FaUsers />, number: "15K+", label: "Happy Guests" },
    { icon: <FaGlobe />, number: "80+", label: "Cities" },
    { icon: <FaAward />, number: "4.9★", label: "Average Rating" },
  ];

  return (
    <>
      <Navbar />

      <section className="bg-[#0b0b0b] min-h-screen pt-32 pb-20 text-white">
        <div className="max-w-7xl mx-auto px-6">

          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-teal-400">
              About AryanFastBooking
            </h1>

            <p className="mt-6 text-gray-400 max-w-3xl mx-auto leading-8">
              We connect travelers with premium hotels worldwide.
              Our mission is to provide luxurious stays, secure booking,
              and unforgettable travel experiences at the best prices.
            </p>
          </motion.div>

          {/* Stats */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">
            {stats.map((item, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                className="bg-[#151515] p-8 rounded-2xl border border-red-900/30 text-center"
              >
                <div className="text-4xl text-red-500 flex justify-center mb-4">
                  {item.icon}
                </div>

                <h2 className="text-4xl font-bold text-teal-400">
                  {item.number}
                </h2>

                <p className="mt-2 text-gray-400">
                  {item.label}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Mission */}
          <div className="mt-24 grid lg:grid-cols-2 gap-12 items-center">

            <img
              src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900"
              alt="Luxury Hotel"
              className="rounded-3xl"
            />

            <div>
              <h2 className="text-4xl font-bold text-teal-400">
                Our Mission
              </h2>

              <p className="mt-6 text-gray-400 leading-8">
                Our goal is to make hotel booking fast, secure and enjoyable.
                We carefully select premium hotels and ensure every guest
                experiences luxury, comfort and exceptional hospitality.
              </p>

              <button className="mt-8 bg-red-700 hover:bg-red-600 px-8 py-4 rounded-full font-semibold">
                Explore Hotels
              </button>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default About;
