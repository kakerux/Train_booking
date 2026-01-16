import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Result = () => {
  const { state } = useLocation();

  const [trains, setTrains] = useState([]);
  const [selectedTrain, setSelectedTrain] = useState(null);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    const fetchTrains = async () => {
      console.log("STATE:", state);

      const res = await fetch(
        `http://localhost:3000/trains?from=${state.from}&to=${state.to}&date=${state.date}`
      );
      const data = await res.json();

      console.log("API data:", data);
console.log("Passengers:", state.passengers);


      const filtered = data.filter(train =>
  train.from.trim().toLowerCase() === state.from.trim().toLowerCase() &&
  train.to.trim().toLowerCase() === state.to.trim().toLowerCase() &&
  train.date === state.date &&
  Number(train.availableSeats) >= Number(state.passengers)
)

      setTrains(filtered)
    }

    fetchTrains()
  }, [state])

  const confirmTicket = async () => {
    if (!selectedTrain) return

    const booking = {
      from: state.from,
      to: state.to,
      date: state.date,
      passengers: state.passengers,
      train: selectedTrain.name,
      time: selectedTrain.time,
      price: selectedTrain.price,
      status: "Confirmed"
    }

    await fetch("http://localhost:3000/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(booking)
    });

    setConfirmed(true)
  }

  if (!state) {
    return <p className="text-white p-8">No search data found</p>;
  }

  return (
    <div className="p-8 text-white bg-slate-900 min-h-screen">
      <h1 className="text-2xl mb-6">Available Trains</h1>

      {trains.length === 0 && (
        <p className="text-gray-400">No trains found</p>
      )}

      {trains.map(train => (
        <div
          key={train.id}
          className={`bg-slate-800 p-6 rounded-xl max-w-md mb-6 border ${
            selectedTrain?.id === train.id
              ? "border-green-500"
              : "border-transparent"
          }`}
        >
          <p><strong>Train:</strong> {train.name}</p>
          <p><strong>Time:</strong> {train.time}</p>
          <p><strong>Fare:</strong> ₹{train.price}</p>
          <p><strong>Seats:</strong> {train.availableSeats}</p>

          <button
            onClick={() => setSelectedTrain(train)}
            className="mt-4 w-full bg-blue-600 py-2 rounded-lg"
          >
            Select Train
          </button>
        </div>
      ))}

      {selectedTrain && (
        <button
          onClick={confirmTicket}
          disabled={confirmed}
          className={`mt-6 w-full py-3 rounded-lg font-semibold transition ${
            confirmed
              ? "bg-green-600 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {confirmed ? "Ticket Confirmed" : "Confirm Ticket"}
        </button>
      )}
    </div>
  );
};

export default Result;
