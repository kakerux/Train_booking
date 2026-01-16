// import React from 'react'
import {useNavigate} from 'react-router-dom'
import React, { useState } from 'react'



const SignUp = () => {

    let Navigate=useNavigate()


    let [form,setform] = useState({
            myname:"",
            myemail:"",
            mynumber:"",
            mypassword:""
        })
    
    
        let handlechange=(e)=>{
            setform({...form,[e.target.name]: e.target.value })
        }

        const handleSubmit=(e)=>{
            e.preventDefault()

            let LocalData = JSON.parse(localStorage.getItem('user'))
            if(form.myemail===LocalData.email && form.mypassword===LocalData.password){
                alert("Login Success")
                localStorage.setItem("isLoggedIn", "true")
                // localStorage.setItem('use')
                

                Navigate('/home')

                
            }
            else{
                alert("Invalid Credentials")
            }
        }
 console.log("loaded");
 const MovePage =()=>{
       Navigate('/login')
    }
 
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 border border-white/10">
      
      <h1 className="text-3xl font-bold text-center text-white mb-6">Login</h1>

      <form className="text-3xl font-bold text-center text-white mb-6" onSubmit={handleSubmit}>

        <input type="text" className="w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50" placeholder='Enter Email' name='myemail' value={form.myemail} onChange={handlechange} /> <br /><br />
        <input type="text" className="w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50" placeholder='Enter Password' name='mypassword' value={form.mypassword} onChange={handlechange} /> <br /><br />

        <button className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg" type="submit">Login</button>
        <p className="text-center text-gray-400 text-sm">
        Don’t have an account?{" "}
        <span
          onClick={MovePage}
          className="text-blue-400 cursor-pointer hover:underline"
        >
          Sign up
        </span>
      </p>
        
      </form>

      

    </div>
    </div>
  )
}

export default SignUp
