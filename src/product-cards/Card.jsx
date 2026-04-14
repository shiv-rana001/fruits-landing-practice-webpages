import React from 'react'

const Card = (props) => {
  return (
    <div>
        <img src={props.image} alt="" />
        <h2 className='card_title font-bold'>{props.title}</h2>
        <p className='card_description font-normal opacity-50' >{props.description}</p>
        <p className='card_price font-bold'>{props.price}</p>
    </div>
  )
}

export default Card 