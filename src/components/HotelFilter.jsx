import { FaSearch } from "react-icons/fa";

const HotelFilter = ({
  search,
  setSearch,
  sort,
  setSort,
}) => {
  return (
    <div className="bg-[#161616] rounded-3xl p-6 border border-gray-800">

      <h2 className="text-2xl font-bold text-teal-400 mb-6">
        Filters
      </h2>

      {/* Search */}

      <div className="mb-6">

        <label className="text-gray-300 block mb-2">
          Search Hotel
        </label>

        <div className="flex items-center bg-[#222] rounded-xl px-4">

          <FaSearch className="text-red-500" />

          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none text-white p-4 w-full"
          />

        </div>

      </div>

      {/* Sort */}

      <div>

        <label className="text-gray-300 block mb-2">
          Sort Price
        </label>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="bg-[#222] text-white rounded-xl p-4 w-full outline-none"
        >
          <option value="">Default</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>

      </div>

    </div>
  );
};

export default HotelFilter;
