import React from "react";
import {Route, Routes , Navigate} from 'react-router-dom'
// import { BrowserRouter } from "react-router-dom"
import FormHandling from "./FormHandling";
import SignUp from "./SignUp";
import Home from "./Home"
import HeroSection from "./HeroSection";
import BookingForm from "./BookingForm";
import RailChildCard from "./RailChildCard";
import Result from "./Result";
import CardResult from "./CardResult";
import ProtectedRoute from "./ProtectedRoute";
import BookingHistory from "./BookingHistory";

const Routing =()=>{
    return(
        <>
        <Routes>

            <Route path="/" element={<Navigate to="/home" replace />} />

            <Route path='/login' element={<FormHandling/>} />
            <Route path='/signup' element={<SignUp/>} />
            <Route path="/home" element={<Home/>} />
            {/* <Route path="/" element={<HeroSection/>} /> */}
            {/* <Route path="/" element={<BookingForm/>} /> */}
            {/* <Route path="/" element={<RailChildCard/>} /> */}
            <Route path="/result" element={<ProtectedRoute> <Result /> </ProtectedRoute>} />
            <Route path="/history" element={<ProtectedRoute> <BookingHistory/> </ProtectedRoute>} />
            <Route path="/cardresult" element={ <ProtectedRoute> <CardResult /> </ProtectedRoute>} />


        </Routes>
        </>
    )
}

export default Routing 