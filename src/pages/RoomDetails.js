import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

function RoomDetails() {
  const location = useLocation();
  const room = location.state;

  if (!room) {
    return <p className="p-10">No room selected.</p>;
  }

  // ✅ CLEAN BOOKING FUNCTION
  const handleBooking = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/booking/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`,
        },
        body: JSON.stringify({
          room_id: room.id,            // ✅ correct (matches backend)
          check_in: "2026-05-01",      // you can make this dynamic later
          check_out: "2026-05-02",
          guests: 2,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        alert("Booking successful!");
      } else {
        alert(data.error || "Booking failed");
      }

    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="bg-white min-h-screen">

      <Navbar minimal={true} />

      <div className="pt-24 px-10 max-w-6xl mx-auto">

        {/* IMAGE */}
        <img
  src={`http://127.0.0.1:8000${room.image}`}
  alt=""
  className="w-full h-[400px] object-cover rounded-xl mb-8"
/>

        {/* TITLE */}
        <h1 className="text-4xl font-semibold mb-4">
          {room.name}
        </h1>

        {/* DESCRIPTION */}
        <p className="text-gray-600 mb-6">
          {room.description || "Enjoy a luxurious and comfortable stay with premium amenities."}
        </p>

        {/* AMENITIES */}
        <div className="flex gap-6 text-gray-600 mb-6">
          <span>Up to 2-4 Guests</span>
          <span>Comfortable Beds</span>
          <span>Free Wi-Fi</span>
          <span>Air Conditioning</span>
        </div>

        {/* PRICE */}
        <h2 className="text-2xl font-semibold mb-6">
          ₱{room.price} / night
        </h2>

        {/* BUTTON */}
        <button
          onClick={handleBooking}
          className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800"
        >
          Book Now
        </button>

      </div>
    </div>
  );
}

export default RoomDetails;