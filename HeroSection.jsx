import React, { useState } from 'react'
import "./Tailwind.css"

const HeroSection=({onBookNow}) => {


const trains = [
  {
    id: 1,
    title: "Sachkhand SF Exp",
    description: "Scenic night route with sleeper pods.",
    price: "800",
    video: "/856360-hd_1920_1080_30fps.mp4",
  },
  {
    id: 2,
    title: "NDLS Shatabdi",
    description: "Morning coastal views with breakfast service.",
    price: "1250",
    video: "/854751-hd_1920_1080_25fps.mp4",
  },
  {
    id: 3,
    title: "Kamalapati-Rewa Vande Bharat Express",
    description: "High-altitude journey through the Alps.",
    price: "3200",
    video: "/854037-hd_1920_1080_30fps.mp4",
  },
]

const [current,setCurrent]=useState(0)
const train=trains[current]



  return (
    
      <div
      className="relative w-full h-[80vh]"    >
        <video className="absolute inset-0 w-full h-full object-cover"
        key={train.video}
        autoPlay
        loop
        muted
        playsInline><source src={train.video} type='video/mp4'></source></video>
      <div className="absolute inset-0 bg-black/50"></div>

      <div className="relative z-10 h-full flex items-center px-12">
        <div className="max-w-xl text-white">
          
          <span className="inline-block mb-4 px-4 py-1 text-sm bg-blue-600 rounded">
            RECOMMENDED
          </span>

          <h1 className="text-5xl font-bold leading-tight mb-4">
            {train.title}
          </h1>

          <p className="text-lg text-gray-200 mb-6">
            {train.description}
          </p>

          <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded text-white font-semibold transition" onClick={onBookNow}>
            Book Now –  ₹{train.price}
          </button>
        </div>
      </div>

<button
  onClick={() =>
    setCurrent((current + 1) % trains.length)
  }
  className="absolute z-20 right-6 top-1/2 text-white text-2xl"
>
  ▶
</button>

<button
  onClick={() =>
    setCurrent((current - 1 + trains.length) % trains.length)
  }
  className="absolute z-20 left-6 top-1/2 text-white text-2xl"
>
  ◀
</button>


    </div>

   
    
    
  )
}

export default HeroSection