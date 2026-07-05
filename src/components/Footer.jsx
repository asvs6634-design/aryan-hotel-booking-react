import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black border-t border-red-900/30">

      <div className="max-w-7xl mx-auto px-6 py-16">

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-teal-400">
              AryanFastBooking
            </h2>

            <p className="text-gray-400 mt-5 leading-8">
              Experience luxury hotels around the world with premium
              comfort, unbeatable prices and unforgettable memories.
            </p>

            <div className="flex gap-4 mt-8">

              <div className="w-10 h-10 rounded-full bg-red-700 hover:bg-teal-500 hover:text-black duration-300 flex justify-center items-center cursor-pointer text-white">
                <FaFacebookF />
              </div>

              <div className="w-10 h-10 rounded-full bg-red-700 hover:bg-teal-500 hover:text-black duration-300 flex justify-center items-center cursor-pointer text-white">
                <FaInstagram />
              </div>

              <div className="w-10 h-10 rounded-full bg-red-700 hover:bg-teal-500 hover:text-black duration-300 flex justify-center items-center cursor-pointer text-white">
                <FaTwitter />
              </div>

              <div className="w-10 h-10 rounded-full bg-red-700 hover:bg-teal-500 hover:text-black duration-300 flex justify-center items-center cursor-pointer text-white">
                <FaLinkedinIn />
              </div>

            </div>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Quick Links
            </h3>

            <ul className="space-y-4 mt-6 text-gray-400">

              <li>
                <Link to="/" className="hover:text-teal-400">
                  Home
                </Link>
              </li>

              <li>
                <Link to="/hotels" className="hover:text-teal-400">
                  Hotels
                </Link>
              </li>

              <li>
                <Link to="/about" className="hover:text-teal-400">
                  About
                </Link>
              </li>

              <li>
                <Link to="/contact" className="hover:text-teal-400">
                  Contact
                </Link>
              </li>

            </ul>

          </div>

          {/* Services */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Services
            </h3>

            <ul className="space-y-4 mt-6 text-gray-400">

              <li>Luxury Hotels</li>
              <li>Resort Booking</li>
              <li>Business Hotels</li>
              <li>Family Packages</li>
              <li>24/7 Support</li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-xl font-bold text-white">
              Contact
            </h3>

            <div className="space-y-5 mt-6 text-gray-400">

              <div className="flex gap-3">
                <FaPhoneAlt className="text-red-500 mt-1" />
                <span>+91 9876543210</span>
              </div>

              <div className="flex gap-3">
                <FaEnvelope className="text-red-500 mt-1" />
                <span>support@aryanbooking.com</span>
              </div>

              <div className="flex gap-3">
                <FaMapMarkerAlt className="text-red-500 mt-1" />
                <span>New Delhi, India</span>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="border-t border-gray-800">

        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center">

          <p className="text-gray-500 text-sm">
            © 2026 AryanFastBooking. All Rights Reserved.
          </p>

          <p className="text-gray-500 text-sm mt-3 md:mt-0">
            Developed by <span className="text-teal-400">Aryan Singh</span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;
