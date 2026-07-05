import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";

const HotelCard = ({ hotel }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="bg-[#151515] rounded-3xl overflow-hidden shadow-lg border border-gray-800"
    >

      <img
        src={hotel.thumbnail}
        alt={hotel.name}
        className="w-full h-64 object-cover hover:scale-110 duration-500"
      />

      <div className="p-6">

        <div className="flex justify-between items-center">

          <h3 className="text-2xl font-bold text-white">
            {hotel.name}
          </h3>

          <div className="flex items-center gap-1 text-teal-400">
            <FaStar />
            {hotel.rating}
          </div>

        </div>

        <div className="flex items-center gap-2 text-gray-400 mt-4">
          <FaMapMarkerAlt />
          {hotel.location}
        </div>

        <div className="flex justify-between items-center mt-8">

          <div>
            <p className="text-gray-500 text-sm">
              Starting From
            </p>

            <h2 className="text-red-500 text-3xl font-bold">
              ₹{Math.round(hotel.price)}
            </h2>
          </div>

          <Link
  to={`/hotel/${hotel.id}`}
  className="bg-red-700 hover:bg-red-600 transition px-5 py-3 rounded-xl text-white"
>
  View Details →
</Link>

        </div>

      </div>

    </motion.div>
  );
};

export default HotelCard;
