// import React from 'react'
import React,{ useState } from 'react'
import {useNavigate} from 'react-router-dom'

const FormHandling = () => {

    // let [myname,setmyname]=useState("")
    // let [myemail,setmyemail]=useState("")
    // let [mynumber,setmynumber]=useState("")

    let Navigate=useNavigate()


    let [form,setform] = useState({
        myname:"",
        myemail:"",
        mynumber:"",
        mypassword:""
    })
    
    let [error,setError]= useState({
       nameerr:"",emailerr:"",numbererr:"",passerr:""
    })


    let handlechange=(e)=>{
        setform({...form,[e.target.name]: e.target.value })
    }
    let handleSubmit=(e)=>{

        e.preventDefault()
        // alert(`
        //     myname${form.myname} and 
        //     my email${form.myemail} and 
        //     my number${form.mynumber}.`)

let newErrors = {
    nameerr: "",
    emailerr: "",
    numbererr: "",
    passerr:""
  }

  let valid=true

  if (!form.myname.trim()) {
    newErrors.nameerr = "Please enter your name"
    valid=false
  }

  if (!form.myemail.trim()) {
    newErrors.emailerr = "Please enter your email"
    valid=false
  }

  if (!form.mynumber.trim()) {
    newErrors.numbererr = "Please enter your number"
    valid=false
  }
  if (!form.mypassword.trim()) {
    newErrors.numbererr = "Please enter your password"
    valid=false
  }

  setError(newErrors)

  
  if(valid){
    alert("submitted")

    localStorage.setItem(
  "user",
  JSON.stringify({
    name: form.myname,
    email: form.myemail,
    number: form.mynumber,
    password: form.mypassword
  })
)


    Navigate('/signup')
  }
    }
    

  return (
    <div className='min-h-screen flex items-center justify-center bg-slate-900 px-4'>
    <div className='w-full max-w-md bg-slate-800 rounded-2xl shadow-xl p-8 border border-white/10'>
      <h1 className="text-3xl font-bold text-center text-white mb-6">Sign Up</h1>

      <form onSubmit={handleSubmit} className='space-y-5'>

        <p style={{color:"red"}}>{error.nameerr}</p><br />
        <input type="text" placeholder='Enter Your Name' name='myname' className='w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50 ' value={form.myname} onChange={handlechange} /> <br /><br />
        <p style={{color:"red"}}>{error.emailerr}</p> <br />
         <input type="text" placeholder='Enter Your Email' name='myemail' value={form.myemail} className='w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50' onChange={handlechange} /> <br /><br />
        <p style={{color:"red"}}>{error.numbererr}</p> <br />
        <input type="text" name='mynumber' placeholder='Enter Your Number' className='w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50' value={form.mynumber} onChange={handlechange} /> <br /><br />
        <p style={{color:"red"}}>{error.passerr}</p> <br />
        <input type="text" name='mypassword' placeholder='Enter Your Password' className='w-full bg-slate-900 text-white placeholder-gray-400 px-4 py-3 rounded-lg border border-white/10 outline-none focus:ring-2 focus:ring-blue-500/50' value={form.mypassword} onChange={handlechange} /> <br /><br />

        <button type="submit" className='w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-3 rounded-lg'>Sign Up</button> <br />
        
      </form>
    </div>
    </div>
  )
}

export default FormHandling
