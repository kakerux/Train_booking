// import React from 'react'
import React, { useState } from 'react'

// const Hook = () => {

//     // keyword [variable,function] = useState(initial value)
//     let [count,setcount]= useState(0)

//     // let count=0

//     let Inc=()=>{
//         setcount(count+1)
//     }
//     let Dec=()=>{
//         setcount(count-1)
//     }
//   return (
//     <div>
//       <h1>Use State</h1>
//       <button onClick={Inc}>Increament</button> <br />
//       <button onClick={Dec}>Dectrement</button> <br />

//       Count: {count}
//     </div>
//   )
// }

const Hook = () => {
    let [myname,setmyname]=useState("")
// let myname=""

let changeinp=(e)=>{
    // console.log(e);
    setmyname(e.target.value)
    
}
  return (
    <div>
      <input type="text" onChange={changeinp}/>
      Name: {myname}
    </div>
  )
}



export default Hook
