import React from 'react'
import "./Tailwind.css"
import { useState } from 'react'
import HeroSection from './HeroSection'
import BookingForm from './BookingForm'
import RailCards from './RailCards'
import Footer from './Footer'
import { useEffect} from "react"
import { useNavigate } from 'react-router-dom'
import { useRef } from 'react'
import RouteMap from './RouteMap'
import SignUp from './SignUp'



const Home = () => {


  // Toggle Route Map 
  const [showMap, setShowMap] = useState(false);

  // username
  const[userName,setUserName]=useState("")


const bookingRef= useRef(null)


    const [Open , setOpen] = useState(false)


    const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn");
  const user =JSON.parse(localStorage.getItem("user"));

  setIsLoggedIn(!!loggedIn);
  if (user) {
    setUserName(user.name);
  }
  }, []);

  const handleLogout = () => {
  localStorage.removeItem("isLoggedIn");
  localStorage.removeItem("user")
  setUserName("")
  setIsLoggedIn(false);
  setOpen(false);
  navigate("/login");
};


// to scroll to booking form 
const scrollToBooking = () => {
  bookingRef.current?.scrollIntoView({ behavior: "smooth" })
}



  return (
    <>
      
    <div className="w-full bg-slate-700 px-8 ">
  <header>
    <nav>
      <ul className='flex justify-between items-center h-15'>
        <div className="flex items-center gap-2 text-blue-400 font-semibold text-lg">
      <span className="text-3xl">🚆</span>
      <span className='text-2xl'>RailEase</span>
    </div>

        <li>
          <ul className='flex items-center gap-8 text-gray-200'>
            <li className='cursor-pointer hover:text-white' onClick={()=>bookingRef.current?.scrollIntoView({behavior:"smooth"})}>Book Tickets</li>
            <li className='cursor-pointer hover:text-white'  onClick={() => setShowMap(prev => !prev)}>Route Map</li>
            <li className='cursor-pointer hover:text-white' onClick={()=>bookingRef.current?.scrollIntoView({behavior:"smooth"})}>Schedule</li>

            <li className="profile-menu">
              <span className="relative cursor-pointer"><span onClick={()=>setOpen(!Open)}>👤</span></span>

              <ul className={`absolute right-0 mt-4 w-50 bg-slate-900 shadow-lg rounded z-50 ${Open ? "block" : "hidden"}`}>


                {isLoggedIn ? (
    <>
      <li className="px-4 py-2 hover:bg-slate-800 cursor-pointer" >
       {userName}
      </li>
      <li className="px-4 py-2 hover:bg-slate-800 cursor-pointer" onClick={()=> navigate('/history')}>
        Booking History
      </li>
      <li
        onClick={handleLogout}
        className="px-4 py-2 text-red-400 hover:bg-slate-800 cursor-pointer"
      >
        Logout
      </li>
    </>
  ) : (
    <>
      <li
        onClick={() => navigate("/login")}
        className="px-4 py-2 hover:bg-slate-800 cursor-pointer"
      >
        Sign Up
      </li>
      <li
        onClick={() => navigate("/signup")}
        className="px-4 py-2 hover:bg-slate-800 cursor-pointer"
      >
        Login
      </li>
    </>
  )}


              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </header>
</div>

{showMap && <RouteMap onClose={()=>setShowMap(false)} />}


<HeroSection onBookNow={scrollToBooking}/>
<div className="" ref={bookingRef}>
  <BookingForm />
 
</div>

{/* <div className='text-white bg-slate-900 text-6xl'>
  Available Routes
</div>
<div className="w-[50%] h-1 bg-white"></div> */}


<section className="bg-slate-900 min-h-screen py-16" ref={bookingRef}>
  <RailCards />
</section>

<Footer/>




    </>
  )
}

export default Home
