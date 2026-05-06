import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PaymentPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state;

  const [paymentMethod, setPaymentMethod] = useState("GCash");
  const [referenceCode, setReferenceCode] = useState("");

  if (!booking) {
    return <p className="p-10">No booking found.</p>;
  }

  const handlePayment = async () => {
    const token = localStorage.getItem("token");

    if (!referenceCode) {
      alert("Please enter reference code");
      return;
    }

    try {
      const res = await fetch(
        `http://127.20.10.3:8000/api/pay-booking/${booking.id}/`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({
            payment_method: paymentMethod,
            reference_code: referenceCode,
            payment_status: "pending",
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        alert("Payment submitted successfully!");
        navigate("/my-bookings");
      } else {
        alert(data.error || "Payment failed");
      }

    } catch (error) {
      console.error(error);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100">

      <Navbar minimal={true} />

      <div className="pt-28 px-6 md:px-10 max-w-6xl mx-auto">

        <div className="grid lg:grid-cols-2 gap-10">

          {/* LEFT */}
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden">

            <img
              src={`http://127.20.10.3:8000${booking.room_image}`}
              alt=""
              className="w-full h-80 object-cover"
            />

            <div className="p-8">

              <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-3">
                Booking Summary
              </p>

              <h1 className="text-4xl font-light text-gray-900 mb-4">
                {booking.room_name}
              </h1>

              <div className="space-y-3 text-gray-600">

                <div className="flex justify-between">
                  <p>Check In</p>
                  <p>{booking.check_in}</p>
                </div>

                <div className="flex justify-between">
                  <p>Check Out</p>
                  <p>{booking.check_out}</p>
                </div>

                <div className="flex justify-between">
                  <p>Guests</p>
                  <p>{booking.guests}</p>
                </div>

                <div className="border-t pt-4 flex justify-between text-xl font-semibold text-gray-900">
                  <p>Total</p>
                  <p>₱{booking.price}</p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className="bg-white rounded-3xl shadow-xl p-8">

            <p className="uppercase tracking-[4px] text-sm text-gray-400 mb-3">
              Secure Payment
            </p>

            <h2 className="text-4xl font-light text-gray-900 mb-8">
              Complete Payment
            </h2>

            {/* PAYMENT METHODS */}
            <div className="mb-8">

              <label className="block text-gray-700 mb-4">
                Select Payment Method
              </label>

              <div className="grid grid-cols-2 gap-4">

                <button
                  onClick={() => setPaymentMethod("GCash")}
                  className={`border rounded-2xl p-5 transition ${
                    paymentMethod === "GCash"
                      ? "bg-black text-white border-black"
                      : "bg-white"
                  }`}
                >
                  <h3 className="text-lg font-semibold">
                    GCash
                  </h3>
                </button>

                <button
                  onClick={() => setPaymentMethod("GoTyme")}
                  className={`border rounded-2xl p-5 transition ${
                    paymentMethod === "GoTyme"
                      ? "bg-black text-white border-black"
                      : "bg-white"
                  }`}
                >
                  <h3 className="text-lg font-semibold">
                    GoTyme
                  </h3>
                </button>

              </div>

            </div>

            {/* PAYMENT INFO */}
            <div className="bg-gray-100 rounded-2xl p-6 mb-8">

              <p className="font-semibold text-lg mb-4">
                Payment Instructions
              </p>

              {paymentMethod === "GCash" ? (
                <div className="space-y-2 text-gray-700">
                  <p>GCash Number:</p>
                  <p className="font-semibold text-xl">
                    09123456789
                  </p>
                  <p>Account Name: StayEase Hotel</p>
                </div>
              ) : (
                <div className="space-y-2 text-gray-700">
                  <p>GoTyme Number:</p>
                  <p className="font-semibold text-xl">
                    09123456789
                  </p>
                  <p>Account Name: StayEase Hotel</p>
                </div>
              )}

            </div>

            {/* REFERENCE CODE */}
            <div className="mb-8">

              <label className="block text-gray-700 mb-3">
                Reference Code
              </label>

              <input
                type="text"
                value={referenceCode}
                onChange={(e) => setReferenceCode(e.target.value)}
                placeholder="Enter payment reference code"
                className="w-full border border-gray-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-black"
              />

            </div>

            {/* BUTTON */}
            <button
              onClick={handlePayment}
              className="w-full bg-black text-white py-4 rounded-2xl text-lg hover:bg-gray-800 transition"
            >
              Submit Payment
            </button>

            <p className="text-center text-sm text-gray-500 mt-5">
              Your payment will be reviewed by admin.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default PaymentPage;