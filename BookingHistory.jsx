import { useEffect, useState } from "react";

const BookingHistory = () => {
  const [history, setHistory] = useState([]);

  useEffect(() => {
  fetchBookings();
}, []);

const fetchBookings = async () => {
  const res = await fetch("http://localhost:3000/bookings");
  const data = await res.json();
  setHistory(data);
}

  if (history.length === 0) {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-8">
        <h1 className="text-2xl mb-4">Booking History</h1>
        <p className="text-gray-400">No bookings found.</p>
      </div>
    );
  }

//   cancel booking
const cancelBooking = async (id) => {
  await fetch(`http://localhost:3000/bookings/${id}`, {
    method: "DELETE"
  });

  fetchBookings();
};

// edit
const editBooking = async (id) => {
  await fetch(`http://localhost:3000/bookings/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      status: "Rescheduled"
    })
  });

  fetchBookings();
};




  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-2xl mb-6">Booking History</h1>

      <div className="grid gap-6 max-w-3xl">
        {history.map((booking) => (
          <div
            key={booking.id}
            className="bg-slate-800 p-6 rounded-xl border border-white/10"
          >
            <p><strong>From:</strong> {booking.from}</p>
            <p><strong>To:</strong> {booking.to}</p>
            <p><strong>Date:</strong> {booking.date}</p>
            <p><strong>Passengers:</strong> {booking.passengers}</p>

            <hr className="my-3 border-gray-600" />

            <p><strong>Train:</strong> {booking.train}</p>
            <p><strong>Time:</strong> {booking.time}</p>
            <p><strong>Fare:</strong> ₹{booking.price}</p>
            <p
  className={`font-semibold mt-2 ${
    booking.status === "Cancelled"
      ? "text-red-400"
      : "text-green-400"
  }`}
>
  {booking.status}
</p>

<div className="flex gap-4 mt-4">
  <button
    onClick={() => editBooking(booking.id)}
    className="bg-yellow-500 px-4 py-2 rounded-lg"
  >
    Edit
  </button>

  <button
    onClick={() => cancelBooking(booking.id)}
    className="bg-red-600 px-4 py-2 rounded-lg"
  >
    Remove
  </button>
</div>

          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingHistory;
