import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    name: "John Anderson",
    country: "United States",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Amazing experience! The hotel was luxurious, clean, and the booking process was incredibly easy.",
  },
  {
    id: 2,
    name: "Sophia Williams",
    country: "United Kingdom",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Loved every moment of our stay. The rooms were beautiful and customer service was exceptional.",
  },
  {
    id: 3,
    name: "Daniel Brown",
    country: "Canada",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    review:
      "One of the best hotel booking websites I've ever used. Highly recommended!",
  },
];

const Testimonials = () => {
  return (
    <section className="bg-[#0d0d0d] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-teal-400 uppercase tracking-[5px]">
            Testimonials
          </p>

          <h2 className="text-5xl font-bold text-white mt-3">
            What Our Guests Say
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mt-16">

          {testimonials.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ y: -8 }}
              className="bg-[#1a1a1a] rounded-3xl p-8 border border-gray-800"
            >

              <div className="flex gap-1 text-teal-400">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>

              <p className="text-gray-300 mt-6 leading-8">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4 mt-8">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-red-600"
                />

                <div>
                  <h3 className="text-white font-semibold text-lg">
                    {item.name}
                  </h3>

                  <p className="text-gray-400 text-sm">
                    {item.country}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Testimonials;
