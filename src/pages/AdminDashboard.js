import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function AdminDashboard() {
  const [data, setData] = useState({ users: [], bookings: [] });
  const [analytics, setAnalytics] = useState({
    total_bookings: 0,
    total_revenue: 0,
  });

  const [rooms, setRooms] = useState([]);
  const [editingRoom, setEditingRoom] = useState(null);

  const [roomName, setRoomName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchDashboard();
    fetchAnalytics();
    fetchRooms();
  }, [token]);

  const fetchDashboard = async () => {
    const res = await fetch("http://127.20.10.3:8000/api/admin-dashboard/", {
      headers: { Authorization: `Token ${token}` },
    });
    const result = await res.json();
    setData(result);
  };

  const fetchAnalytics = async () => {
    const res = await fetch("http://127.20.10.3:8000/api/admin-analytics/", {
      headers: { Authorization: `Token ${token}` },
    });
    const result = await res.json();
    setAnalytics(result);
  };

  const fetchRooms = async () => {
    const res = await fetch("http://127.20.10.3:8000/api/rooms/");
    const result = await res.json();
    setRooms(result);
  };

  const addRoom = async () => {
    const formData = new FormData();
    formData.append("name", roomName);
    formData.append("price", price);
    if (image) formData.append("image", image);

    const res = await fetch("http://127.20.10.3:8000/api/add-room/", {
      method: "POST",
      headers: { Authorization: `Token ${token}` },
      body: formData,
    });

    const data = await res.json();

    if (res.ok) {
      alert("Room added!");
      resetForm();
      fetchRooms();
    } else {
      alert(data.error);
    }
  };

  const startEdit = (room) => {
    setEditingRoom(room);
    setRoomName(room.name);
    setPrice(room.price);
  };

  const updateRoom = async () => {
    const formData = new FormData();
    formData.append("name", roomName);
    formData.append("price", price);
    if (image) formData.append("image", image);

    const res = await fetch(
      `http://127.20.10.3:8000/api/update-room/${editingRoom.id}/`,
      {
        method: "PUT",
        headers: { Authorization: `Token ${token}` },
        body: formData,
      }
    );

    if (res.ok) {
      alert("Room updated!");
      resetForm();
      fetchRooms();
    }
  };

  const deleteRoom = async (id) => {
    await fetch(`http://127.20.10.3:8000/api/delete-room/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Token ${token}` },
    });
    fetchRooms();
  };

  const resetForm = () => {
    setEditingRoom(null);
    setRoomName("");
    setPrice("");
    setImage(null);
  };

  const deleteBooking = async (id) => {
    await fetch(`http://127.20.10.3:8000/api/delete-booking/${id}/`, {
      method: "DELETE",
      headers: { Authorization: `Token ${token}` },
    });
    fetchDashboard();
  };

  const updateStatus = async (id, status) => {
    await fetch(`http://127.20.10.3:8000/api/update-booking/${id}/`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Token ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    fetchDashboard();
  };

const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

const currentMonth = "2026-05";

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar minimal={true} />

      <div className="pt-24 px-6 md:px-12 max-w-7xl mx-auto">

        {/* HEADER */}
        <h1 className="text-4xl font-light text-gray-900 mb-10">
          Admin Dashboard
        </h1>

        {/* ANALYTICS */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
            <p className="text-gray-500 text-sm">Total Bookings</p>
            <h2 className="text-3xl font-semibold mt-2">
              {analytics.total_bookings}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border hover:shadow-md transition">
            <p className="text-gray-500 text-sm">Total Revenue</p>
            <h2 className="text-3xl font-semibold mt-2">
              ₱{analytics.total_revenue}
            </h2>
          </div>
        </div>

        {/* ADD / EDIT ROOM */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            {editingRoom ? "Edit Room" : "Add Room"}
          </h2>

          <div className="bg-white p-6 rounded-2xl shadow-sm border grid md:grid-cols-4 gap-4">

            <input
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              placeholder="Room Name"
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Price"
              className="border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="border rounded-lg px-3 py-2"
            />

            <div className="flex gap-2">
              {editingRoom ? (
                <>
                  <button
                    onClick={updateRoom}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg w-full"
                  >
                    Update
                  </button>
                  <button
                    onClick={resetForm}
                    className="bg-gray-300 hover:bg-gray-400 text-black px-4 py-2 rounded-lg w-full"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  onClick={addRoom}
                  className="bg-black hover:bg-gray-800 text-white px-4 py-2 rounded-lg w-full"
                >
                  Add
                </button>
              )}
            </div>

          </div>
        </div>

        {/* ROOMS */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">
            Rooms
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {rooms.map((room) => (
              <div
                key={room.id}
                className="bg-white rounded-2xl shadow-sm border overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={`http://127.20.10.3:8000${room.image}`}
                  className="w-full h-48 object-cover"
                />

                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {room.name}
                  </h3>
                  <p className="text-gray-600">₱{room.price}</p>

                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => startEdit(room)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg w-full"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => deleteRoom(room.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg w-full"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}

          </div>
        </div>

{/* RESERVATION CALENDAR */}
<div className="mb-16">

  <div className="flex justify-between items-center mb-8">

    <div>
      <h2 className="text-3xl font-semibold text-gray-900">
        Reservation Calendar
      </h2>

      <p className="text-gray-500 mt-1">
        Room availability and bookings
      </p>
    </div>

  </div>

  <div className="bg-white rounded-3xl shadow-xl overflow-x-auto border">

    {/* DAYS HEADER */}
    <div className="flex bg-gray-100 border-b">

      <div className="w-48 min-w-[200px] p-4 font-semibold border-r">
        Room
      </div>

      {daysInMonth.map((day) => (
        <div
          key={day}
          className="p-3 min-w-[60px] border-r text-center font-semibold"
        >
          {day}
        </div>
      ))}

    </div>

    {/* ROOM ROWS */}
    {rooms.map((room) => (

      <div
        key={room.id}
        className="flex border-b"
      >

        {/* ROOM NAME */}
        <div className="w-48 min-w-[200px] p-4 font-medium border-r bg-white">
          {room.name}
        </div>

        {/* DAYS */}
        {daysInMonth.map((day) => {

          const formattedDay =
             `${currentMonth}-${String(day).padStart(2, "0")}`;

          const booked =
            room.unavailable_dates?.includes(formattedDay);

          return (
            <div
              key={day}
              className="h-14 min-w-[60px] border-r flex items-center justify-center"
            >

              {booked ? (
                <div className="w-8 h-8 rounded bg-red-400"></div>
              ) : (
                <div className="w-8 h-8 rounded bg-green-400"></div>
              )}

            </div>
          );
        })}

      </div>

    ))}

  </div>

  {/* LEGEND */}
  <div className="flex gap-6 mt-6">

    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-green-400 rounded"></div>
      <p className="text-sm text-gray-600">Available</p>
    </div>

    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-red-400 rounded"></div>
      <p className="text-sm text-gray-600">Booked</p>
    </div>

  </div>

</div>
    {/* ROOMS */}
    {rooms.map((room) => (

      <div
        key={room.id}
        className="grid grid-cols-8 border-b items-center"
      >

        {/* ROOM NAME */}
        <div className="p-4 font-medium bg-gray-50 border-r">
          {room.name}
        </div>

       {/* DAYS */}
{daysInMonth.map((day) => {

  const formattedDay = `${currentMonth}-${String(day).padStart(2, "0")}`;

  const booked =
    room.unavailable_dates?.includes(formattedDay);

  return (
    <div
      key={day}
      className="h-14 min-w-[60px] border-r flex items-center justify-center"
    >

      {booked ? (
        <div className="w-8 h-8 rounded bg-red-400"></div>
      ) : (
        <div className="w-8 h-8 rounded bg-green-400"></div>
      )}

    </div>
  );

})}

  {/* LEGEND */}
  <div className="flex gap-6 mt-6">

    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-green-400 rounded"></div>
      <p className="text-sm text-gray-600">Available</p>
    </div>

    <div className="flex items-center gap-2">
      <div className="w-5 h-5 bg-red-400 rounded"></div>
      <p className="text-sm text-gray-600">Booked</p>
    </div>

  </div>
      </div>))}
</div>

        {/* USERS */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Users
          </h2>

          <div className="bg-white rounded-2xl shadow-sm border p-4 divide-y">
            {data.users?.map((u, i) => (
              <div key={i} className="py-2 text-sm text-gray-700">
                {u.username} — {u.email}
              </div>
            ))}
          </div>
        </div>

        {/* BOOKINGS */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">
            Bookings
          </h2>

          <div className="space-y-4">

            {data.bookings?.map((b) => (
              <div
                key={b.id}
                className="bg-white rounded-2xl shadow-sm border p-5 flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-900">
                    {b.room_name}
                  </p>
                  <p className="text-gray-600">₱{b.price}</p>
                  <p className="text-xs text-gray-500">
                    Status: {b.status}
                  </p>
                </div>

                <p>Payment: {b.payment_status}</p>
<p>Method: {b.payment_method}</p>
<p>Reference: {b.reference_code}</p>

                <div className="flex gap-2">
                  <button
                    onClick={() => updateStatus(b.id, "approved")}
                    className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-lg"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => updateStatus(b.id, "rejected")}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-lg"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => deleteBooking(b.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    
  );
}

export default AdminDashboard;