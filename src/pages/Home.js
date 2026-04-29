import React, { useState } from "react";
import { Calendar, User, BedDouble } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [message, setMessage] = useState("");

  const handleCheck = () => {
    const today = new Date().toISOString().split("T")[0];
    const maxGuests = rooms * 2;

    if (!checkIn || !checkOut) {
      setMessage("Please select check-in and check-out dates.");
      return;
    }

    if (checkIn < today) {
      setMessage("Check-in date cannot be in the past.");
      return;
    }

    if (new Date(checkOut) <= new Date(checkIn)) {
      setMessage("Check-out must be after check-in.");
      return;
    }

    if (guests > maxGuests) {
      setMessage(`Maximum ${maxGuests} guests allowed for ${rooms} room(s).`);
      return;
    }

    const nights =
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

    setMessage(
      `Available! ${nights} night(s), ${guests} guest(s), ${rooms} room(s).`
    );
  };

  return (
    <div className="font-sans bg-white">

      <Navbar minimal={false} />

      {/* HERO */}
      <section className="relative h-screen">
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32"
          className="absolute w-full h-full object-cover"
          alt=""
        />
        <div className="absolute w-full h-full bg-black/40"></div>

        <div className="relative z-10 h-full flex flex-col justify-center px-16 text-white">
          <h1 className="text-6xl font-light mb-6">
            Stay Easy.
            <br />
            Live Beautifully.
          </h1>
          <p className="max-w-md mb-6 text-gray-200">
            Experience comfort, elegance, and unforgettable stays.
          </p>
        </div>
      </section>

      {/* BOOKING BAR */}
      <div className="relative z-20 -mt-16 px-6 md:px-10">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3">
            <Calendar className="text-gray-500" />
            <div>
              <label className="text-xs text-gray-400">Check In</label>
              <input type="date"
                min={new Date().toISOString().split("T")[0]}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="text-gray-500" />
            <div>
              <label className="text-xs text-gray-400">Check Out</label>
              <input type="date"
                min={checkIn || new Date().toISOString().split("T")[0]}
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <User className="text-gray-500" />
            <div>
              <label className="text-xs text-gray-400">Guests</label>
              <input
                type="number"
                min="1"
                max={rooms * 2}
                value={guests}
                onChange={(e) => {
                  let value = parseInt(e.target.value) || 1;
                  if (value > rooms * 2) value = rooms * 2;
                  setGuests(value);
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BedDouble className="text-gray-500" />
            <div>
              <label className="text-xs text-gray-400">Rooms</label>
              <select
                value={rooms}
                onChange={(e) => {
                  const newRooms = parseInt(e.target.value);
                  setRooms(newRooms);
                  if (guests > newRooms * 2) {
                    setGuests(newRooms * 2);
                  }
                }}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
              </select>
            </div>
          </div>

          <button onClick={handleCheck} className="bg-black text-white px-6 py-3 rounded-lg">
            Check
          </button>

        </div>

        {message && (
          <p className="mt-4 text-center text-gray-800">{message}</p>
        )}
      </div>

      {/* ROOMS */}
      <section className="px-10 py-20 bg-gray-50">
        <h2 className="text-4xl mb-10">Our Rooms</h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            { name: "Deluxe Room", price: 3500, img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" },
            { name: "Suite Room", price: 6000, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b" },
            { name: "Standard Room", price: 2500, img: "https://images.unsplash.com/photo-1618773928121-c32242e63f39" },
          ].map((room, i) => (
            <div key={i} className="bg-white shadow rounded-xl overflow-hidden">
              <img src={room.img} className="h-60 w-full object-cover" />
              <div className="p-5">
                <h3>{room.name}</h3>
                <p>₱{room.price} / night</p>
                <button
                  onClick={() =>
                    navigate("/room", {
                      state: {
                        name: room.name,
                        price: room.price,
                        image: room.img,
                      },
                    })
                  }
                  className="mt-4 bg-black text-white px-4 py-2 rounded"
                >
                  Book
                </button>
              </div>
            </div>
          ))}

        </div>
      </section>

     {/* AMENITIES */}
<section className="px-10 py-24 bg-white">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-4xl font-light text-gray-900 mb-4">
      Amenities
    </h2>
    <p className="text-gray-500 mb-12">
      Everything you need for a comfortable and luxurious stay
    </p>

    <div className="grid md:grid-cols-4 gap-8">

      {[
        { title: "Free Wi-Fi", desc: "High-speed internet access" },
        { title: "Swimming Pool", desc: "Relax and unwind anytime" },
        { title: "Fitness Gym", desc: "Modern equipment available" },
        { title: "Parking", desc: "Secure and spacious area" },
      ].map((item, i) => (
        <div
          key={i}
          className="p-8 border border-gray-200 rounded-xl hover:shadow-lg transition"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {item.title}
          </h3>
          <p className="text-sm text-gray-500">
            {item.desc}
          </p>
        </div>
      ))}

    </div>
  </div>
</section>


{/* ABOUT */}
<section className="px-10 py-24 bg-gray-50">
  <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

    <img
      src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
      className="rounded-2xl shadow-lg w-full h-[350px] object-cover"
      alt=""
    />

    <div>
      <h2 className="text-4xl font-light text-gray-900 mb-6">
        About StayEase
      </h2>

      <p className="text-gray-600 leading-relaxed mb-4">
        StayEase is designed to provide guests with a seamless and comfortable
        hotel booking experience. Our platform combines modern technology with
        exceptional hospitality to ensure every stay is effortless and enjoyable.
      </p>

      <p className="text-gray-600 leading-relaxed">
        From elegant rooms to premium amenities, we focus on delivering quality,
        convenience, and satisfaction for every guest.
      </p>
    </div>

  </div>
</section>


{/* TESTIMONIALS */}
<section className="px-10 py-24 bg-white">
  <div className="max-w-6xl mx-auto text-center">

    <h2 className="text-4xl font-light text-gray-900 mb-4">
      Guest Reviews
    </h2>
    <p className="text-gray-500 mb-12">
      Hear what our guests say about their experience
    </p>

    <div className="grid md:grid-cols-3 gap-8">

      {[
        {
          text: "Amazing experience! The rooms were clean and booking was very easy.",
          name: "Maria Santos",
        },
        {
          text: "Everything was smooth from reservation to check-out.",
          name: "John Cruz",
        },
        {
          text: "Beautiful hotel and great service. Highly recommended.",
          name: "Angela Reyes",
        },
      ].map((review, i) => (
        <div
          key={i}
          className="p-8 border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition text-left"
        >
          <p className="text-gray-600 mb-6 leading-relaxed">
            “{review.text}”
          </p>

          <h4 className="font-semibold text-gray-900">
            {review.name}
          </h4>
        </div>
      ))}

    </div>
  </div>
</section>

    </div>
  );
}

export default Home;