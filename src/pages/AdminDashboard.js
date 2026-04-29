import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [data, setData] = useState({ users: [], bookings: [] });
  const [analytics, setAnalytics] = useState({
    total_bookings: 0,
    total_revenue: 0,
  });

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("http://127.0.0.1:8000/api/admin-dashboard/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      const result = await res.json();
      setData(result);
    };

    const fetchAnalytics = async () => {
      const res = await fetch("http://127.0.0.1:8000/api/admin/analytics/", {
        headers: {
          Authorization: `Token ${token}`,
        },
      });

      const result = await res.json();
      setAnalytics(result);
    };

    fetchData();
    fetchAnalytics();
  }, []);

  // DELETE BOOKING
  const deleteBooking = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/admin/delete-booking/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: `Token ${token}`,
      },
    });

    window.location.reload();
  };

  // UPDATE STATUS
  const updateStatus = async (id, status) => {
    await fetch(`http://127.0.0.1:8000/api/admin/update-booking/${id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({ status }),
    });

    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar minimal={true} />

      <div className="pt-24 px-10">

        <h1 className="text-3xl font-semibold mb-6 text-gray-900">
          Admin Dashboard
        </h1>

        {/* ANALYTICS */}
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <div className="bg-white p-6 rounded-xl shadow border">
            <p className="text-gray-500 text-sm">Total Bookings</p>
            <h2 className="text-2xl font-semibold">
              {analytics.total_bookings}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow border">
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <h2 className="text-2xl font-semibold">
              ₱{analytics.total_revenue}
            </h2>
          </div>
        </div>

        {/* USERS */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Users
          </h2>

          <div className="bg-white rounded-xl shadow border p-4">
            {data.users?.map((u, i) => (
              <div
                key={i}
                className="border-b py-2 text-sm text-gray-700"
              >
                {u.username} — {u.email}
              </div>
            ))}
          </div>
        </div>

        {/* BOOKINGS */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">
            Bookings
          </h2>

          <div className="bg-white rounded-xl shadow border p-4 space-y-4">

            {data.bookings?.map((b) => (
              <div
                key={b.id}
                className="flex justify-between items-center border p-4 rounded-lg"
              >

                {/* INFO */}
                <div>
                  <p className="font-semibold text-gray-900">
                    {b.room_name}
                  </p>
                  <p className="text-sm text-gray-600">
                    ₱{b.price}
                  </p>
                  <p className="text-xs text-gray-500">
                    Status: {b.status}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="flex gap-2">

                  <button
                    onClick={() => updateStatus(b.id, "approved")}
                    className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateStatus(b.id, "rejected")}
                    className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </div>
  );
}

export default AdminDashboard;