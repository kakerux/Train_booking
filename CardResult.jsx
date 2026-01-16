import { useLocation } from "react-router-dom";
import { useState } from "react"



const CardResult = () => {
 const { state } = useLocation();
  const [passengers, setPassengers] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  if (!state) {
    return <p className="text-white text-center">No train selected</p>;
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-2xl w-full max-w-md text-white">

        <h2 className="text-xl font-bold mb-2">{state.name}</h2>
        <p className="text-gray-400">{state.route}</p>
        <p className="mt-1 text-sm">Departure: {state.time}</p>

        <div className="mt-4">
          <label className="text-sm">Passengers</label>
          <input
            type="number"
            min="1"
            value={passengers}
            onChange={(e) => setPassengers(e.target.value)}
            className="w-full mt-1 p-2 bg-slate-900 border border-white/10 rounded"
          />
        </div>

        <p className="mt-4 font-semibold">
          Total: ₹{passengers * state.price}
        </p>

        <button
          onClick={() => setConfirmed(true)}
          className={`mt-6 w-full py-3 rounded-lg ${
            confirmed ? "bg-green-600" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {confirmed ? "Ticket Confirmed" : "Confirm Ticket"}
        </button>
      </div>
    </div>
  );
};

export default CardResult
