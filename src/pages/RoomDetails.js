import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

function RoomDetails() {
  const location = useLocation();
  const room = location.state;

  if (!room) {
    return <p className="p-10">No room selected.</p>;
  }

  const handleBooking = async () => {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token); // 🔥 DEBUG

    if (!token) {
      alert("Please login first");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8000/api/booking/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Token ${token}`, // ✅ correct format
        },
        body: JSON.stringify({
          room_name: room.name,
          price: room.price,
          check_in: "2026-05-01",
          check_out: "2026-05-02",
          guests: 2,
        }),
      });

      const data = await res.json();
      console.log("RESPONSE:", data); // 🔥 DEBUG

      if (res.status === 401) {
        alert("Unauthorized - please login again");
        return;
      }

      if (res.ok) {
        alert("Booking successful!");
      } else {
        alert(data.error || "Booking failed");
      }

    } catch (error) {
      console.error("FETCH ERROR:", error);
      alert("Server error");
    }
  };

  return (
    <div className="bg-white min-h-screen">

      <Navbar minimal={true} />

      <div className="pt-24 px-10 max-w-6xl mx-auto">

        <img
          src={room.image}
          alt=""
          className="w-full h-[400px] object-cover rounded-xl mb-8"
        />

        <h1 className="text-4xl font-semibold mb-4">
          {room.name}
        </h1>

        <p className="text-gray-600 mb-6">
          Enjoy a luxurious and comfortable stay with premium amenities,
          elegant design, and top-tier service.
        </p>

        <div className="flex gap-6 text-gray-600 mb-6">
          <span>Up to 2-4 Guests</span>
          <span>Comfortable Beds</span>
          <span>Free Wi-Fi</span>
          <span>Air Conditioning</span>
        </div>

        <h2 className="text-2xl font-semibold mb-6">
          ₱{room.price} / night
        </h2>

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