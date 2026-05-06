import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function Login() {
  const navigate = useNavigate();

  // STATE
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // 🔒 REDIRECT IF ALREADY LOGGED IN
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/");
    }
  }, [navigate]);

  // LOGIN FUNCTION
  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.20.10.3:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: email,
          password: password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        // ✅ SAVE TOKEN
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.first_name);

        // ✅ SAVE USERNAME (clean version)
        localStorage.setItem("username", email.split("@")[0]);

        // ✅ REDIRECT
        navigate("/");
      } else {
        alert(data.error || "Login failed");
      }
    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen relative">

      {/* BACKGROUND */}
      <img
        src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa"
        className="absolute w-full h-full object-cover"
        alt=""
      />
      <div className="absolute w-full h-full bg-black/60"></div>

      <Navbar minimal={true} />

      <div className="relative z-10 flex items-center justify-center h-screen px-4">
        <div className="bg-white/10 backdrop-blur-md p-10 rounded-xl border border-white/20 shadow-xl w-full max-w-md text-white">

          <h2 className="text-2xl mb-6 font-semibold text-center">
            Login
          </h2>

          <input
            type="text"
            placeholder="Email / Username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 p-3 rounded bg-white/20 border border-white/30 placeholder-gray-300"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-white text-black py-3 rounded hover:bg-gray-200 transition"
          >
            Login
          </button>

          <p className="text-center mt-4 text-sm">
            No account?{" "}
            <Link to="/signup" className="underline">
              Sign Up
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Login;