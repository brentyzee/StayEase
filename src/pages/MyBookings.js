import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function MyBookings() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      const token = localStorage.getItem("token");

      const res = await fetch("http://127.20.10.3:8000/api/my-bookings/", {
        headers: {
          "Authorization": `Token ${token}`,
        },
      });

      const data = await res.json();
      setBookings(data);
    };

    fetchBookings();
  }, []);

  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />

      <div className="max-w-5xl mx-auto pt-24 px-6">
        <h2 className="text-3xl mb-8">My Bookings</h2>

        {bookings.length === 0 ? (
          <p>No bookings yet.</p>
        ) : (
          <div className="space-y-4">
            {bookings.map((b, i) => (
              <div key={i} className="bg-white p-6 rounded shadow">
                <h3 className="text-xl font-semibold">{b.room_name}</h3>
                <p>₱{b.price}</p>
                <p>{b.check_in} → {b.check_out}</p>
                <p>{b.guests} guests</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyBookings;