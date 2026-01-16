
// import React from "react"

import Navbar from "./Navbar"
import Footer from "./Footer"
import "./App.css"
import Img1 from './assets/react.svg'
// for any folder you have to import from it
// when its in public folder you can directly access it like in img tag

const App=()=>{

  // JS code here
  let name="nishant"
  // let age=parseInt(prompt("age?"))
  // age>18?alert("able to vote"):alert("not able to")
  
  // let age = document.querySelector("#age").value
  // let answer=document.querySelector("#ans") 
  // age>18?answer.innerHTML="able to vote":answer.innerHTML="not able to"

  return(

    <>

      <Navbar/>
       
      <h1 className="react">Hellow from react {12+7}</h1>
      <p style={{color:"greenyellow", backgroundColor:"red"}}>Lorem ipsum dolor sit amet consectetur adipisicing.</p>
      <h1>My name is {name}</h1>
      {/* <input type="text" id="age" />
      <button onClick={check}>check</button>
      <h1 id="ans"></h1> */}
      <img src="vite.svg" alt="" />


      <Footer/>

    </>

      )
  

}



export default App