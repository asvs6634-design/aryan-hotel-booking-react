import { motion } from "framer-motion";
import { FaPaperPlane, FaGift } from "react-icons/fa";

const Newsletter = () => {
  return (
    <section className="bg-[#0b0b0b] py-24">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="rounded-3xl overflow-hidden bg-linear-to-r from-red-900 via-black to-teal-900 p-10 md:p-16 shadow-2xl"
        >

          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* Left */}
            <div>

              <div className="inline-flex items-center gap-2 bg-red-700 px-4 py-2 rounded-full text-white mb-6">
                <FaGift />
                <span>Special Offer</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Get <span className="text-teal-400">20% OFF</span> On Your
                First Booking
              </h2>

              <p className="text-gray-300 mt-6 leading-8">
                Subscribe to our newsletter and receive exclusive hotel deals,
                luxury offers, and travel inspiration directly in your inbox.
              </p>

            </div>

            {/* Right */}
            <div>

              <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-[#181818] rounded-xl px-5 py-4 text-white outline-none border border-gray-700 focus:border-red-600"
                />

                <button className="mt-5 w-full bg-red-700 hover:bg-red-600 duration-300 rounded-xl py-4 text-white font-semibold flex justify-center items-center gap-3">
                  <FaPaperPlane />
                  Subscribe Now
                </button>

              </div>

            </div>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Newsletter;
