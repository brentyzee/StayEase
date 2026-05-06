import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://127.20.10.3:8000/api/admin-login/", {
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

      console.log("LOGIN RESPONSE:", data); // 🔥 DEBUG

      if (res.ok) {
        // ✅ SAVE DATA
        localStorage.setItem("token", data.token);
        localStorage.setItem("name", data.first_name);
        localStorage.setItem("isAdmin", "true");

        alert("Admin login successful");

        // ✅ FIXED ROUTE
        navigate("/admin-dashboard");
      } else {
        alert(data.error || "Login failed");
      }

    } catch (error) {
      console.error("LOGIN ERROR:", error);
      alert("Server error");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-100">

      <div className="p-8 shadow-lg rounded w-96 bg-white">

        <h2 className="text-xl mb-4 text-center font-semibold">
          Admin Login
        </h2>

        <input
          placeholder="Email / Username"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-black text-white p-2 rounded hover:bg-gray-800"
        >
          Login
        </button>

      </div>
    </div>
  );
}

export default AdminLogin;
