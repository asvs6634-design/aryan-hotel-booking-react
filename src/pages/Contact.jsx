import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="bg-[#0B0B0B] min-h-screen pt-32 pb-20 text-white">

        <div className="max-w-7xl mx-auto px-6">

          {/* Heading */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl font-bold text-teal-400">
              Contact Us
            </h1>

            <p className="mt-5 text-gray-400 max-w-2xl mx-auto">
              Have questions or need help booking your perfect hotel?
              We'd love to hear from you.
            </p>

          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 mt-20">

            {/* Left Side */}

            <div className="space-y-8">

              <div className="bg-[#161616] rounded-2xl p-6 border border-red-900/20 flex gap-5">

                <FaPhoneAlt className="text-red-500 text-3xl mt-1" />

                <div>

                  <h3 className="text-2xl font-semibold">
                    Phone
                  </h3>

                  <p className="text-gray-400 mt-2">
                    +91 9876543210
                  </p>

                </div>

              </div>

              <div className="bg-[#161616] rounded-2xl p-6 border border-red-900/20 flex gap-5">

                <FaEnvelope className="text-red-500 text-3xl mt-1" />

                <div>

                  <h3 className="text-2xl font-semibold">
                    Email
                  </h3>

                  <p className="text-gray-400 mt-2">
                    support@aryanbooking.com
                  </p>

                </div>

              </div>

              <div className="bg-[#161616] rounded-2xl p-6 border border-red-900/20 flex gap-5">

                <FaMapMarkerAlt className="text-red-500 text-3xl mt-1" />

                <div>

                  <h3 className="text-2xl font-semibold">
                    Address
                  </h3>

                  <p className="text-gray-400 mt-2">
                    New Delhi, India
                  </p>

                </div>

              </div>

            </div>

            {/* Contact Form */}

            <div className="bg-[#161616] rounded-3xl p-8 border border-red-900/20">

              <form className="space-y-6">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-4 rounded-xl bg-[#222] outline-none"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-4 rounded-xl bg-[#222] outline-none"
                />

                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full p-4 rounded-xl bg-[#222] outline-none"
                />

                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className="w-full p-4 rounded-xl bg-[#222] outline-none"
                ></textarea>

                <button
                  type="submit"
                  className="w-full bg-red-700 hover:bg-red-600 py-4 rounded-xl font-semibold"
                >
                  Send Message
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;
