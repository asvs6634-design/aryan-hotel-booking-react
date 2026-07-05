import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import { FaMapMarkerAlt, FaStar } from "react-icons/fa";

const HotelDetails = () => {
  const { id } = useParams();

  const [hotel, setHotel] = useState(null);

  useEffect(() => {
    const fetchHotel = async () => {
      try {
        const res = await api.get("/hotels/");
        const selected = res.data.data.find((item) => item.id === Number(id));
        setHotel(selected);
      } catch (err) {
        console.log(err);
      }
    };

    fetchHotel();
  }, [id]);

  if (!hotel)
    return (
      <div className="min-h-screen bg-black text-white flex justify-center items-center">
        Loading...
      </div>
    );

  return (
    <>
      <Navbar />

      <section className="bg-[#0B0B0B] pt-32 pb-20 min-h-screen">

        <div className="max-w-7xl mx-auto px-6">

          {/* Image Slider */}

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 3000 }}
            className="rounded-3xl overflow-hidden"
          >
            {hotel.photos.map((photo, index) => (
              <SwiperSlide key={index}>
                <img
                  src={photo}
                  alt={hotel.name}
                  className="w-full h-125 object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Details */}

          <div className="grid lg:grid-cols-3 gap-10 mt-12">

            <div className="lg:col-span-2">

              <h1 className="text-5xl font-bold text-white">
                {hotel.name}
              </h1>

              <div className="flex gap-8 mt-6">

                <div className="flex items-center gap-2 text-teal-400">
                  <FaStar />
                  {hotel.rating}
                </div>

                <div className="flex items-center gap-2 text-gray-400">
                  <FaMapMarkerAlt />
                  {hotel.location}
                </div>

              </div>

              <p className="text-gray-400 mt-8 leading-8">
                {hotel.description}
              </p>

            </div>

            {/* Booking Card */}

            <div className="bg-[#171717] rounded-3xl p-8 h-fit">

              <h2 className="text-red-500 text-4xl font-bold">
                ₹{Math.round(hotel.price)}
              </h2>

              <p className="text-gray-400">
                Per Night
              </p>

              <button className="mt-8 w-full bg-red-700 hover:bg-red-600 py-4 rounded-xl text-white font-semibold">
                Book Now
              </button>

            </div>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default HotelDetails;
