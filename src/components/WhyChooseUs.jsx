import { motion } from "framer-motion";
import {
  FaHotel,
  FaTags,
  FaHeadset,
  FaShieldAlt,
} from "react-icons/fa";

const features = [
  {
    icon: <FaHotel />,
    title: "Luxury Hotels",
    desc: "Stay in handpicked premium hotels with exceptional comfort.",
  },
  {
    icon: <FaTags />,
    title: "Best Price Guarantee",
    desc: "Get exclusive deals and unbeatable prices every time.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Our support team is always available to help you.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Secure Booking",
    desc: "Your booking and payment are safe and encrypted.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="bg-[#111111] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl font-bold text-center text-teal-400"
        >
          Why Choose Us
        </motion.h2>

        <p className="text-center text-gray-400 mt-4">
          Experience luxury, comfort, and world-class service.
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mt-16">
          {features.map((item, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10, scale: 1.03 }}
              className="bg-[#1A1A1A] border border-teal-500/20 rounded-3xl p-8 text-center"
            >
              <div className="w-16 h-16 mx-auto rounded-full bg-red-700 flex items-center justify-center text-teal-400 text-2xl">
                {item.icon}
              </div>

              <h3 className="text-2xl text-white font-bold mt-6">
                {item.title}
              </h3>

              <p className="text-gray-400 mt-4">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
