import { FaLocationDot, FaCalendarDays, FaUsers } from "react-icons/fa6";
import { FaSearch } from "react-icons/fa";

const SearchBar = () => {
  return (
    <div className="relative -mt-10 z-20">
      <div className="max-w-6xl mx-auto bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">

          {/* Location */}
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-4 py-3">
            <FaLocationDot className="text-red-500 text-xl" />
            <div className="w-full">
              <p className="text-gray-400 text-sm">Destination</p>
              <input
                type="text"
                placeholder="Search city..."
                className="bg-transparent outline-none text-white w-full"
              />
            </div>
          </div>

          {/* Check In */}
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-4 py-3">
            <FaCalendarDays className="text-teal-400 text-xl" />
            <div className="w-full">
              <p className="text-gray-400 text-sm">Check In</p>
              <input
                type="date"
                className="bg-transparent text-white outline-none w-full"
              />
            </div>
          </div>

          {/* Check Out */}
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-4 py-3">
            <FaCalendarDays className="text-teal-400 text-xl" />
            <div className="w-full">
              <p className="text-gray-400 text-sm">Check Out</p>
              <input
                type="date"
                className="bg-transparent text-white outline-none w-full"
              />
            </div>
          </div>

          {/* Guests */}
          <div className="flex items-center gap-3 bg-black/40 rounded-xl px-4 py-3">
            <FaUsers className="text-teal-400 text-xl" />
            <div className="w-full">
              <p className="text-gray-400 text-sm">Guests</p>

              <select className="bg-transparent text-white outline-none w-full">
                <option className="text-black">1 Guest</option>
                <option className="text-black">2 Guests</option>
                <option className="text-black">3 Guests</option>
                <option className="text-black">4 Guests</option>
              </select>
            </div>
          </div>

          {/* Button */}
          <button className="bg-linear-to-r from-red-700 to-red-500 hover:scale-105 duration-300 rounded-xl text-white font-semibold flex items-center justify-center gap-3">
            <FaSearch />
            Search
          </button>

        </div>

      </div>
    </div>
  );
};

export default SearchBar;
