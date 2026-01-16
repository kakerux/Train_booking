import React from 'react'
import RailChildCard from './RailChildCard'

const RailCards = () => {
    let Data=[{
    src:"/rail1.jpg",
    name:"Rajdhani Express",
    prize:"1000",
    discription:"Banglore ➔ New Delhi"
  },
{
  src:"/rail2.jpg",
  name:"Shatabdi Express",
  prize:"1200",
  discription:"Mumbai ➔ Ahmedabad"
},
{
    src:"/rail3.jpg",
    name:"Vande Bharat Express",
    prize:"3000",
    discription:"Banaras ➔ Khajuraho"
},
{
    src:"/rail4.jpg",
    name:"Duronto Express",
    prize:"1400",
    discription:"Mumbai Csmt (CSMT) ➔ Howrah Jn (HWH)"
},
{
    src:"/rail5.jpg",
    name:"Tejas Express",
    prize:"1500",
    discription:"Patna ➔ Delhi"
}
]
  return (
    <><div className='text-white bg-slate-900 text-6xl flex justify-center'>Available Routes</div>
   <div className="max-w-6xl mx-auto px-6 py-12">
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {Data.map((e, i) => (
      <RailChildCard
        key={i}
        src={e.src}
        name={e.name}
        prize={e.prize}
        
      />
    ))}
  </div>
</div>
</>
  )

}

export default RailCards
