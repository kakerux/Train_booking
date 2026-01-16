import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';

const BookingForm = () => {

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [passengers, setPassengers] = useState(1);

  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    const isLoggedIn=localStorage.getItem("isLoggedIn")
    if(!isLoggedIn){
        navigate('/login')
        return;
    }

    navigate("/result", {
      state: {
        from,
        to,
        date,
        passengers,
      },
    });
  }


  return (
    <>
    
    <div className='bg-slate-900 py-16'>
      <section className="bg-slate-800/70 backdrop-blur-xl max-w-4xl mx-auto px-8 py-6 rounded-2xl shadow-xl border border-white/10">
      <h2 className="text-2xl font-bold mb-6 text-gray-300">Book Your Ticket</h2>

      <form onSubmit={submitHandler} className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input onChange={e => setFrom(e.target.value)} className="w-full
    bg-slate-900
    text-white
    placeholder-gray-400
    px-4
    py-2.5
    rounded-lg
    border border-white/10
    outline-none
    focus:ring-2
    focus:ring-blue-500/50" placeholder="From" />
        <input onChange={e => setTo(e.target.value)} className="w-full
    bg-slate-900
    text-white
    placeholder-gray-400
    px-4
    py-2.5
    rounded-lg
    border border-white/10
    outline-none
    focus:ring-2
    focus:ring-blue-500/50" placeholder="To" />
        <input type="date" onChange={e => setDate(e.target.value)} className="w-full
    bg-slate-900
    text-white
    placeholder-gray-400
    px-4
    py-2.5
    rounded-lg
    border border-white/10
    outline-none
    focus:ring-2
    focus:ring-blue-500/50" />
        <input type="number" onChange={e => setPassengers(e.target.value)} className="w-full
    bg-slate-900
    text-white
    placeholder-gray-400
    px-4
    py-2.5
    rounded-lg
    border border-white/10
    outline-none
    focus:ring-2
    focus:ring-blue-500/50" placeholder="Passengers" />

        <button  className="md:col-span-4
  bg-blue-600
  hover:bg-blue-700
  transition
  text-white
  font-semibold
  py-2.5
  rounded-lg
  mt-2">
          Search Trains
        </button>
      </form>
    </section>
    </div>
    
    </>
  )
}

export default BookingForm
