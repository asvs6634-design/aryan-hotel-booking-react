import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HotelCard from "../components/HotelCard";
import HotelFilter from "../components/HotelFilter";

const Hotels = () => {

  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");

  useEffect(() => {

    const fetchHotels = async () => {

      const res = await api.get("/hotels/");

      setHotels(res.data.data);
      setFilteredHotels(res.data.data);

    };

    fetchHotels();

  }, []);

  useEffect(() => {

    let data = [...hotels];

    if (search) {

      data = data.filter((hotel) =>
        hotel.name.toLowerCase().includes(search.toLowerCase())
      );

    }

    if (sort === "low") {

      data.sort((a, b) => a.price - b.price);

    }

    if (sort === "high") {

      data.sort((a, b) => b.price - a.price);

    }

    setFilteredHotels(data);

  }, [search, sort, hotels]);

  return (
    <>
      <Navbar />

      <section className="bg-[#0d0d0d] min-h-screen pt-36 pb-24">

        <div className="max-w-7xl mx-auto px-6">

          <h1 className="text-5xl font-bold text-teal-400 mb-12">
            Explore Hotels
          </h1>

          <div className="grid lg:grid-cols-4 gap-10">

            <div>
              <HotelFilter
                search={search}
                setSearch={setSearch}
                sort={sort}
                setSort={setSort}
              />
            </div>

            <div className="lg:col-span-3">

              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

                {filteredHotels.map((hotel) => (

                  <HotelCard
                    key={hotel.id}
                    hotel={hotel}
                  />

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Hotels;
