import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaHotel } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Hotels", path: "/hotels" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/90 backdrop-blur-xl shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-red-700 flex items-center justify-center">
            <FaHotel className="text-teal-400 text-xl" />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-teal-400">
              Aryan
            </h1>

            <p className="text-xs tracking-[5px] uppercase text-red-500">
              Fast Booking
            </p>
          </div>

        </Link>

        {/* Desktop Menu */}

        <nav className="hidden md:flex items-center gap-10">

          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `transition duration-300 font-medium ${
                  isActive
                    ? "text-teal-400"
                    : "text-white hover:text-red-500"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

        </nav>

        {/* Button */}

        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:block bg-red-700 hover:bg-red-600 text-white px-6 py-3 rounded-full font-semibold"
        >
          Book Now
        </motion.button>

        {/* Mobile Icon */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white text-2xl"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="md:hidden bg-[#111111] border-t border-gray-800"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `block px-6 py-5 border-b border-gray-800 ${
                    isActive
                      ? "text-teal-400"
                      : "text-white hover:text-red-500"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            <div className="p-6">
              <button className="w-full bg-red-700 py-3 rounded-xl text-white font-semibold">
                Book Now
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>
    </header>
  );
};

export default Navbar;
