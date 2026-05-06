import React, { useState, useEffect } from "react";

import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();



  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch("http://127.20.10.3:8000/api/rooms/");
        const data = await res.json();
        setRooms(data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };

    fetchRooms();
  }, []);

  
  return (
    <div className="font-sans bg-white">

      <Navbar minimal={false} />

  {/* HERO */}
<section className="relative min-h-screen overflow-hidden pt-32">

  {/* Background Image */}
  <img
    src="https://images.unsplash.com/photo-1611892440504-42a792e24d32"
    alt=""
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/55"></div>

  {/* Content */}
  <div className="relative z-10 flex flex-col justify-center min-h-screen px-6 md:px-16 text-white">

    <div className="max-w-2xl mt-[-80px]">

      <h1 className="text-5xl md:text-7xl font-light leading-tight mb-6">
        Stay Easy.
        <br />
        Live Beautifully.
      </h1>

      <p className="text-lg text-gray-200 leading-relaxed mb-10 max-w-xl">
        Experience premium comfort, modern elegance,
        and unforgettable stays crafted for relaxation and luxury.
      </p>

      <div className="flex flex-wrap gap-4">

        <button
          onClick={() =>
            document.getElementById("rooms")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
        >
          Explore Rooms
        </button>

        <button
          onClick={() =>
            document.getElementById("rooms")?.scrollIntoView({
              behavior: "smooth",
            })
          }
          className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition"
        >
          Book Now
        </button>

      </div>

    </div>

  </div>


 

  {/* Bottom Fade */}
  <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
</section>

{/* ROOMS */}
<section
  id="rooms"
  className="relative z-20 px-6 md:px-16 py-24 bg-white"

>

  <div className="flex items-center justify-between mb-12">

    <div>
      <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-3">
        Luxury Suites
      </p>

      <h2 className="text-4xl md:text-5xl font-light text-gray-900">
        Our Rooms
      </h2>
    </div>

  </div>

  <div className="grid md:grid-cols-3 gap-10">

    {rooms.map((room) => (
      <div
        key={room.id}
        className="bg-white rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300"
      >

        <div className="overflow-hidden">
          <img
            src={`http://127.20.10.3:8000${room.image}`}
            alt={room.name}
            className="w-full h-72 object-cover hover:scale-110 transition duration-500"
          />
        </div>

        <div className="p-6">

          <div className="flex justify-between items-center mb-3">

            <h3 className="text-2xl font-semibold text-gray-900">
              {room.name}
            </h3>

            <p className="text-lg font-bold text-gray-700">
              ₱{room.price}
            </p>

          </div>

          <p className="text-gray-500 mb-6">
            Elegant comfort designed for a relaxing and luxurious experience.
          </p>

          <button
            onClick={() =>
              navigate("/room", {
                state: room,
              })
            }
            className="w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800 transition"
          >
            Book Room
          </button>

        </div>

      </div>
    ))}

  </div>

</section>

{/* ABOUT */}
<section
  id="about"
  className="px-6 md:px-16 py-28 bg-gray-50"
>

  <div className="grid md:grid-cols-2 gap-16 items-center">

    <img
      src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
      className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
      alt=""
    />

    <div>

      <p className="uppercase tracking-[5px] text-sm text-gray-400 mb-4">
        About StayEase
      </p>

      <h2 className="text-5xl font-light text-gray-900 mb-8">
        Designed for
        <br />
        Comfort & Luxury
      </h2>

      <p className="text-gray-600 leading-relaxed mb-6">
        StayEase delivers a seamless hotel booking experience
        with elegant rooms, premium services, and modern
        convenience designed for every traveler.
      </p>

      <p className="text-gray-600 leading-relaxed mb-10">
        Whether you’re traveling for business or relaxation,
        our carefully crafted spaces provide comfort,
        sophistication, and unforgettable hospitality.
      </p>

      <button
        onClick={() =>
          document
            .getElementById("rooms")
            .scrollIntoView({ behavior: "smooth" })
        }
        className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition"
      >
        Discover Rooms
      </button>

    </div>

  </div>

</section>

{/* CONTACT */}
<section
  id="contact"
  className="px-6 md:px-16 py-28 bg-black text-white text-center"
>
  <p className="uppercase tracking-[5px] text-sm text-gray-400 mb-4">
    Contact Us
  </p>

  <h2 className="text-5xl font-light mb-8">
    Let’s Plan Your Stay
  </h2>

  <p className="text-gray-400 max-w-2xl mx-auto mb-12">
    Reach out to us for reservations, inquiries,
    and premium accommodation assistance.
  </p>

  <div className="space-y-4 text-lg">
    <p>📍 Cagayan de Oro City, Philippines</p>
    <p>📞 +63 912 345 6789</p>
    <p>✉️ stayease@email.com</p>
  </div>
</section>

</div>
);
}

export default Home;