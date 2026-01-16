import React from 'react'
import ChildCard from './ChildCard'


const Card = () => {

  let Data1=[{
    src:"/shoes1.avif",
    prize:"$888",
    discription:"Classic shoes for you special occations"
  },
{
  src:"/shoes2.webp",
  prize:"$4555",
  discription:"Everyday shoes for your daily routine,"
}]
  // let Data2=[{
  //   src:"/shoes2.webp",
  //   prize:"$4555",
  //   discription:"Everyday shoes for your daily routine,"
  // }]
  return (

    <div style={{display:'flex',margin:'20px',padding:'10px'}}>
      {/* <ChildCard src="/shoes1.avif" 
      prize="$999" discription="Classic shoes for you special occations."/>
      <ChildCard src="/shoes2.webp"
      prize="$2999" discription="Everyday shoes for your daily routine,"/> */}

      {Data1.map((e,i)=>(
        <ChildCard src={e.src} prize={e.prize} discription={e.discription} keys={i}/>
      ))}
      {/* {Data2.map((e)=>(
        <ChildCard src={e.src} prize={e.prize} discription={e.discription}/>
      ))} */}

    </div>
  )
}

export default Card
