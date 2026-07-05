import { useEffect, useState } from "react";
import api from "../services/api";
import HotelCard from "./HotelCard";
import { motion } from "framer-motion";

const FeaturedHotels = () => {
  const [hotels, setHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await api.get("/hotels/");
        setHotels(res.data.data.slice(0, 6)); // Show first 6 hotels
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchHotels();
  }, []);

  return (
    <section className="bg-[#0B0B0B] py-24">

      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-teal-400"
        >
          Featured Hotels
        </motion.h2>

        <p className="text-center text-gray-400 mt-4">
          Discover our hand-picked luxury hotels.
        </p>

        {loading ? (
          <h2 className="text-center text-white mt-16">Loading Hotels...</h2>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">
            {hotels.map((hotel) => (
              <HotelCard key={hotel.id} hotel={hotel} />
            ))}
          </div>
        )}

      </div>

    </section>
  );
};

export default FeaturedHotels;
