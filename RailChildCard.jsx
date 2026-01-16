import React from 'react'
import "./Tailwind.css"
import { useNavigate } from 'react-router-dom'


const RailChildCard = ({ src, name, prize, discription }) => {


    const navigate=useNavigate()
    const handleClick=()=>{
        const isLoggedIn = localStorage.getItem("isLoggedIn")
        if(!isLoggedIn){
            navigate('/login')
            return;
        }
        
        navigate("/cardresult",{
            state:{
                name,
                price: prize,
                route: discription,
                time:"06:30 AM",
            },

        })}
    




  return (

    <>
    
    <div onClick={handleClick} className="cursor-pointer bg-slate-800 rounded-xl p-4 text-white hover:bg-slate-700">
      <img
        src={src}
        alt={name}
        className="w-full h-40 object-cover mb-3"
      />

      <h2 className="font-semibold">{name}</h2>
      {/* <p className="text-gray-400 text-sm">{discription}</p> */}
      <p className="text-blue-400 font-bold mb-3">₹{prize}</p>

      <div className="flex gap-2">
        <button className="flex-1 bg-blue-600 py-2 rounded cursor-pointer hover:bg-blue-700">
          Book Ticket
        </button>
        <button className="flex-1 border border-blue-500 py-2 rounded cursor-pointer hover:bg-blue-600">
          Details
        </button>
      </div>
    </div>
    </>
  )
}


export default RailChildCard
