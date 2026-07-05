import { motion } from "framer-motion";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import SearchBar from "./SearchBar";
import heroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Luxury Hotel"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/70 to-black/40"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-36 lg:pt-44">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="uppercase tracking-[6px] text-teal-400 font-semibold">
            Luxury Hotel Booking
          </p>

          <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight text-white">
            Experience
            <span className="block text-red-600">
              Luxury Like Never Before
            </span>
          </h1>

          <p className="mt-6 text-lg text-gray-300 leading-8">
            Discover premium hotels around the world with the best prices,
            world-class hospitality, and unforgettable experiences.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-wrap gap-5">

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-700 hover:bg-red-600 px-8 py-4 rounded-full flex items-center gap-3 text-white font-semibold"
            >
              Explore Hotels
              <FaArrowRight />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="border border-teal-500 text-teal-400 px-8 py-4 rounded-full flex items-center gap-3 hover:bg-teal-500 hover:text-black transition"
            >
              <FaPlay />
              Watch Video
            </motion.button>

          </div>
        </motion.div>

        {/* Search Bar */}
        <div className="mt-20">
          <SearchBar />
        </div>

      </div>
    </section>
  );
};

export default Hero;
