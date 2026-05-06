import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
function RoomDetails() {
  const location = useLocation();
  const room = location.state;

const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);

  if (!room) {
    return <p className="p-10">No room selected.</p>;
  }

  const nights =
    checkIn && checkOut
      ? Math.max(
          1,
          (new Date(checkOut) - new Date(checkIn)) /
            (1000 * 60 * 60 * 24)
        )
      : 1;

  const total = room.price * nights;

  // ✅ BOOKING FUNCTION
  const handleBooking = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    if (!checkIn || !checkOut) {
      alert("Please select check-in and check-out dates");
      return;
    }

    try {
  const res = await fetch("http://127.20.10.3:8000/api/booking/", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Token ${token}`,
    },
    body: JSON.stringify({
      room_id: room.id,
      check_in: checkIn,
      check_out: checkOut,
      guests: guests,
    }),
  });

  const data = await res.json();

  if (res.ok) {

    navigate("/payment", {
      state: {
        ...data.booking,
        room_name: room.name,
        room_image: room.image,
        price: room.price,
      },
    });

  } else {
    alert(data.error || "Booking failed");
  }

} catch (error) {
  console.error(error);
  alert("Server error");
}

};
  return (
    <div className="bg-gray-50 min-h-screen">

      <Navbar minimal={true} />

      {/* HERO */}
      <div className="relative h-[70vh] overflow-hidden">

        <img
          src={`http://127.20.10.3:8000${room.image}`}
          alt={room.name}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/45"></div>

        <div className="absolute bottom-16 left-10 text-white">

          <p className="uppercase tracking-[5px] text-sm mb-3 text-gray-200">
            Luxury Stay
          </p>

          <h1 className="text-5xl md:text-6xl font-light mb-4">
            {room.name}
          </h1>

          <p className="max-w-xl text-gray-200 text-lg mb-5">
            Experience premium comfort, elegance,
            and unforgettable hospitality.
          </p>

          <div className="flex items-center gap-4">

            <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-full text-sm">
              ⭐ 4.9 Rating
            </div>

            <div className="bg-green-500 px-4 py-2 rounded-full text-sm">
              Available Today
            </div>

          </div>

        </div>

      </div>

      {/* MAIN CONTENT */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-16 grid lg:grid-cols-3 gap-10">

        {/* LEFT SIDE */}
        <div className="lg:col-span-2">

          {/* DESCRIPTION */}
          <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">

            <h2 className="text-3xl font-semibold text-gray-900 mb-6">
              Room Overview
            </h2>

            <p className="text-gray-600 leading-relaxed mb-8">
              {room.description ||
                "Enjoy a luxurious and comfortable stay with premium amenities designed for relaxation and convenience."}
            </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5">

              {[
                "🛏️ King Bed",
                "📶 Fast Wi-Fi",
                "❄️ Air Conditioning",
                "☕ Free Breakfast",
                "🚿 Hot Shower",
                "📺 Smart TV",
                "🏊 Pool Access",
                "🚗 Free Parking",
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-gray-100 hover:bg-black hover:text-white transition duration-300 rounded-2xl p-5 text-center"
                >
                  <p className="font-medium">{item}</p>
                </div>
              ))}

            </div>

          </div>

          {/* GALLERY */}
          <div className="bg-white rounded-3xl shadow-lg p-8">

            <h2 className="text-3xl font-semibold text-gray-900 mb-6">
              Room Gallery
            </h2>

            <div className="grid md:grid-cols-3 gap-4">

              <img
                src={`http://127.20.10.3:8000${room.image}`}
                alt=""
                className="rounded-2xl h-52 w-full object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
                alt=""
                className="rounded-2xl h-52 w-full object-cover"
              />

              <img
                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
                alt=""
                className="rounded-2xl h-52 w-full object-cover"
              />

            </div>

          </div>

          {/* REVIEWS */}
          <div className="bg-white rounded-3xl shadow-lg p-8 mt-8">

            <h2 className="text-3xl font-semibold text-gray-900 mb-8">
              Guest Reviews
            </h2>

            <div className="space-y-6">

              <div className="border-b pb-5">
                <p className="text-yellow-500 mb-2">
                  ★★★★★
                </p>

                <p className="text-gray-600 mb-2">
                  Amazing experience and very comfortable room!
                </p>

                <p className="text-sm text-gray-400">
                  — John D.
                </p>
              </div>

              <div className="border-b pb-5">
                <p className="text-yellow-500 mb-2">
                  ★★★★★
                </p>

                <p className="text-gray-600 mb-2">
                  Smooth booking process and excellent service.
                </p>

                <p className="text-sm text-gray-400">
                  — Sarah M.
                </p>
              </div>

              <div>
                <p className="text-yellow-500 mb-2">
                  ★★★★★
                </p>

                <p className="text-gray-600 mb-2">
                  One of the best hotel stays I’ve had.
                </p>

                <p className="text-sm text-gray-400">
                  — Michael R.
                </p>
              </div>

            </div>

          </div>

        </div>

        {/* BOOKING CARD */}
        <div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 sticky top-28">

            <div className="mb-8">

              <p className="text-gray-500 text-sm mb-2">
                Starting from
              </p>

              <h2 className="text-4xl font-bold text-gray-900">
                ₱{room.price}
              </h2>

              <p className="text-gray-500">
                per night
              </p>

            </div>

            {/* CHECK IN */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Check In
              </label>

              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            {/* CHECK OUT */}
            <div className="mb-5">

              <label className="block text-sm text-gray-600 mb-2">
                Check Out
              </label>

              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            {/* GUESTS */}
            <div className="mb-8">

              <label className="block text-sm text-gray-600 mb-2">
                Guests
              </label>

              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full border border-gray-300 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-black"
              >
                <option value={1}>1 Guest</option>
                <option value={2}>2 Guests</option>
                <option value={3}>3 Guests</option>
                <option value={4}>4 Guests</option>
              </select>

            </div>

            {/* BOOKING SUMMARY */}
            <div className="bg-gray-100 rounded-2xl p-5 mb-8">

              <h3 className="font-semibold text-lg mb-4">
                Booking Summary
              </h3>

              <div className="flex justify-between mb-3">
                <p className="text-gray-600">
                  Price per night
                </p>

                <p className="font-semibold">
                  ₱{room.price}
                </p>
              </div>

              <div className="flex justify-between mb-3">
                <p className="text-gray-600">
                  Nights
                </p>

                <p className="font-semibold">
                  {nights}
                </p>
              </div>

              <div className="flex justify-between mb-3">
                <p className="text-gray-600">
                  Guests
                </p>

                <p className="font-semibold">
                  {guests}
                </p>
              </div>

              <div className="border-t pt-4 mt-4 flex justify-between">
                <p className="font-semibold text-lg">
                  Total
                </p>

                <p className="text-2xl font-bold text-gray-900">
                  ₱{total}
                </p>
              </div>

            </div>

            {/* BUTTON */}
            <button
              onClick={handleBooking}
              className="w-full bg-black text-white py-4 rounded-2xl text-lg font-semibold hover:scale-105 hover:bg-gray-800 transition duration-300 shadow-xl"
            >
              Reserve Now
            </button>

            <p className="text-center text-gray-500 text-sm mt-5">
              No hidden charges • Free cancellation
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default RoomDetails;