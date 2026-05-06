import React, { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async () => {
    if (!name || !email || !password || !confirm) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password !== confirm) {
      setMessage("Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://127.20.10.3:8000/api/signup/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Account created successfully!");
        setName("");
        setEmail("");
        setPassword("");
        setConfirm("");
      } else {
        setMessage("Signup failed.");
      }
    } catch (error) {
      setMessage("Server error. Try again.");
    }
  };

  return (
    <div className="min-h-screen relative">

      {/* BACKGROUND IMAGE */}
      <img
        src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        className="absolute w-full h-full object-cover"
        alt=""
      />

      {/* OVERLAY */}
      <div className="absolute w-full h-full bg-black/60"></div>

      <Navbar minimal={true} />

      {/* CONTENT */}
      <div className="relative z-10 flex items-center justify-center h-screen px-4">

        <div className="flex w-full max-w-5xl rounded-xl overflow-hidden backdrop-blur-md bg-white/10 border border-white/20 shadow-xl">

          {/* LEFT */}
          <div className="w-1/2 hidden md:flex flex-col justify-center p-10 text-white">
            <h2 className="text-3xl font-light mb-4">
              Join Zenvora
            </h2>
            <p className="text-gray-200 text-sm">
              Create an account and start booking with ease.
            </p>
          </div>

          {/* RIGHT */}
          <div className="w-full md:w-1/2 p-10 text-white overflow-y-auto max-h-[600px]">

            <h2 className="text-2xl mb-6 font-semibold">
              Sign Up
            </h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
            />

            <div className="flex gap-3">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-1/2 mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
              />
              <input
                type="password"
                placeholder="Confirm"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                className="w-1/2 mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
              />
            </div>

            {/* MESSAGE */}
            {message && (
              <p className="text-sm mb-4 text-yellow-300">{message}</p>
            )}

            <button
              onClick={handleSignup}
              className="w-full bg-white text-black py-3 rounded hover:bg-gray-200 transition"
            >
              Create Account
            </button>

            <p className="text-center mt-4 text-sm">
              Already have an account?{" "}
              <Link to="/login" className="underline">
                Login
              </Link>
            </p>

          </div>

        </div>
      </div>
    </div>
  );
}

export default Signup;