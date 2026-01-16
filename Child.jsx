import React from 'react'
// rafc
// here props contain the data as objects

// const Child = (props) => {
const Child = (props) => {

    // let {name,age}=props   //Destructuring of an object
    let {data}=props 
    let {myname,myage,mycity} = data
  return (
    <div>
      
      <h1>Child component</h1>
      {/* <p>My name is {props.name} and age is {props.age}</p> */}
      {/* <p>My name is {name} and age is {age}</p> */}


      <p>My name is {myname} and age is {myage}</p>



    </div>
  )
}

export default Child
