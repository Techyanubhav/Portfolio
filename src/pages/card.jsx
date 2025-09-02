import React from 'react'
import './card.css';
function Card({title1,title2,img}) {
  return (
    <div className='card'>
      <h1>{title1}</h1> 
      <h1>{title2}</h1>
      <div className="hovercard">
         <img src={img} alt="" />
      </div>
    </div>
  )
}

export default Card ;