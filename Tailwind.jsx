import React from 'react'
import "./Tailwind.css"

const Tailwind = () => {
  let nishant=()=>{
    alert('hellow nishant')
  }
  return (
    <> 

    {/* sm=> 450-768px manually tailwind is for mobile and laptops*/}
    {/* md=> 758-1024px for laptops */}
    {/* lg=> 1024-1188px if we use it it works for all */}
    <div className='w-full h-screen border border-amber-900 flex justify-center items-center m-3 gap-6 ' id='okk'>
      {/* <h1 className='text-red-500 bg-green-400 w-40'  id='okk'>This is from tailwind</h1>
      <button className='bg-blue-400 rounded-r-2xl'>Sign here</button> */}

<h1>Tailwind</h1>

<button onClick={nishant}>click me</button>

      </div>

    </>
  )
}

export default Tailwind
