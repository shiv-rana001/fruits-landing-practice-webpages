import React from 'react'

const Cards = (props) => {
  return (
    <div className='card' style={{overflow:'hidden'}}>
        <img src={props.image} alt="" className='w-full aspect-square object-cover rounded-[8px] opacity-100' />
        <h1 className='text-[24px] font-[500] line'>{props.title}</h1>
        <p className='text-[20px] font-[400] leading-[150%] opacity-[50%]'>{props.description}</p>
    </div>
  )
}

export default Cards