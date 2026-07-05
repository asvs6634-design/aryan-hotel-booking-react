import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const destinations = [
  {
    city: "Goa",
    image:
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800",
    hotels: "120+ Hotels",
  },
  {
    city: "Jaipur",
    image:
      "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800",
    hotels: "80+ Hotels",
  },
  {
    city: "Mumbai",
    image:
      "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=800",
    hotels: "200+ Hotels",
  },
];

const PopularDestinations = () => {
  return (
    <section className="bg-[#0d0d0d] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-14">
          <h2 className="text-5xl font-bold text-teal-400">
            Popular Destinations
          </h2>

          <p className="text-gray-400 mt-4">
            Explore the most loved travel destinations.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {destinations.map((item) => (
            <motion.div
              whileHover={{ y: -10 }}
              key={item.city}
              className="relative rounded-3xl overflow-hidden group cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.city}
                className="w-full h-105 object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent"></div>

              <div className="absolute bottom-8 left-8">
                <h2 className="text-4xl font-bold text-white">
                  {item.city}
                </h2>

                <p className="text-teal-400 mt-2">
                  {item.hotels}
                </p>

                <button className="mt-5 flex items-center gap-2 bg-red-700 px-5 py-3 rounded-full text-white hover:bg-red-600 transition">
                  Explore
                  <FaArrowRight />
                </button>
              </div>
            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default PopularDestinations;
