import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ minimal }) {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const name = localStorage.getItem("name");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">

      <div className="flex justify-between items-center px-10 py-4">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-6">

          {/* LOGO */}
          <h1
            onClick={() => navigate("/")}
            className="text-xl font-semibold cursor-pointer"
          >
            StayEase
          </h1>

          {!minimal && token && (
            <button
              onClick={() => navigate("/my-bookings")}
              className="text-sm text-gray-600 hover:text-black"
            >
              My Bookings
            </button>
          )}

        </div>

        {/* CENTER MENU */}
        {!minimal && (
          <div className="hidden md:flex gap-8 text-gray-600 text-sm">

            <button onClick={() => navigate("/")}>Home</button>
            <button onClick={() => navigate("/")}>Rooms</button>
            <button onClick={() => navigate("/")}>About</button>
            <button onClick={() => navigate("/")}>Amenities</button>
            <button onClick={() => navigate("/")}>Contact</button>

          </div>
        )}

        {/* RIGHT SIDE */}
        <div className="flex items-center gap-4">

          {token ? (
            <>
              <span className="text-sm text-gray-600">
                Hello, {name}
              </span>

              <button
                onClick={handleLogout}
                className="bg-black text-white px-4 py-2 rounded"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="bg-black text-white px-4 py-2 rounded"
            >
              Login
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

export default Navbar;