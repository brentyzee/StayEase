import React, { useState, useEffect } from "react";
import { Calendar, User, BedDouble } from "lucide-react";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [roomsCount, setRoomsCount] = useState(1);
  const [message, setMessage] = useState("");

  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const res = await fetch("http://127.0.0.1:8000/api/rooms/");
        const data = await res.json();
        setRooms(data);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };

    fetchRooms();
  }, []);

  const handleCheck = () => {
    const today = new Date().toISOString().split("T")[0];
    const maxGuests = roomsCount * 2;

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
      setMessage(`Maximum ${maxGuests} guests allowed.`);
      return;
    }

    const nights =
      (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);

    setMessage(`Available! ${nights} night(s), ${guests} guest(s).`);
  };

  return (
    <div className="font-sans bg-white">

      <Navbar minimal={false} />

      {/* HERO */}
      <section id="home" className="relative h-screen">
        <img
          src="https://images.unsplash.com/photo-1611892440504-42a792e24d32"
          className="absolute w-full h-full object-cover"
          alt=""
        />
        <div className="absolute w-full h-full bg-black/50"></div>

        <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-16 text-white max-w-7xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-light mb-6 leading-tight">
            Stay Easy.
            <br />
            Live Beautifully.
          </h1>
          <p className="max-w-md text-gray-200 text-lg">
            Experience comfort, elegance, and unforgettable stays.
          </p>
        </div>
      </section>

      {/* BOOKING BAR */}
      <div className="relative z-20 -mt-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl border px-6 py-5 flex flex-col md:flex-row gap-6">

          <div className="flex items-center gap-3">
            <Calendar />
            <input type="date" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} />
          </div>

          <div className="flex items-center gap-3">
            <Calendar />
            <input type="date" value={checkOut} onChange={(e) => setCheckOut(e.target.value)} />
          </div>

          <div className="flex items-center gap-3">
            <User />
            <input
              type="number"
              value={guests}
              onChange={(e) => setGuests(parseInt(e.target.value) || 1)}
            />
          </div>

          <div className="flex items-center gap-3">
            <BedDouble />
            <select
              value={roomsCount}
              onChange={(e) => setRoomsCount(parseInt(e.target.value))}
            >
              <option value={1}>1</option>
              <option value={2}>2</option>
              <option value={3}>3</option>
            </select>
          </div>

          <button
            onClick={handleCheck}
            className="bg-black hover:bg-gray-800 text-white px-6 py-3 rounded-xl transition"
          >
            Check
          </button>
        </div>

        {message && (
          <p className="mt-4 text-center text-gray-700">{message}</p>
        )}
      </div>

      {/* ROOMS */}
      <section id="rooms" className="px-6 md:px-12 py-24 bg-gray-50 max-w-7xl mx-auto">
        <h2 className="text-3xl font-light mb-12 text-gray-900">Our Rooms</h2>

        <div className="grid md:grid-cols-3 gap-8">

          {rooms.length === 0 ? (
            <p>Loading rooms...</p>
          ) : (
            rooms.map((room) => (
              <div
                key={room.id}
                className="bg-white shadow-sm rounded-2xl overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={`http://127.0.0.1:8000${room.image}`}
                  className="w-full h-52 object-cover"
                />

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {room.name}
                  </h3>
                  <p className="text-gray-600">₱{room.price} / night</p>

                  <button
                    onClick={() => navigate("/room", { state: room })}
                    className="mt-4 bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-xl transition"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))
          )}

        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 md:px-12 py-24 bg-white text-center max-w-4xl mx-auto">
        <h2 className="text-3xl font-light mb-6 text-gray-900">
          About Zenvora 
        </h2>
        <p className="text-gray-600 text-lg">
          A modern hotel booking system focused on comfort, simplicity, and a seamless experience.
        </p>
      </section>

      {/* CONTACT */}
      <section id="contact" className="px-6 md:px-12 py-24 bg-gray-50 text-center">
        <h2 className="text-3xl font-light mb-6 text-gray-900">Contact Us</h2>

        <p className="text-gray-600 mb-6">
          Have questions? Reach out to us anytime.
        </p>

        <div className="flex flex-col items-center gap-2 text-gray-700">
          <p>Email: Zenvora@gmail.com</p>
          <p>Phone: +63 912 345 6789</p>
        </div>
      </section>

    </div>
  );
}

export default Home;