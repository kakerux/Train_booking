import React from 'react'
import "./Card.css"

const ChildCard = (props) => {
  return (
    <div className='card' key={props.keys}>
      <img className='card-img' src={props.src} alt="" />
      <h1 className='card-title'>{props.prize}</h1>
      <p className='card-disc'>{props.discription}</p>
      <button>Buy Now</button>
    </div>
  )
}

export default ChildCard
