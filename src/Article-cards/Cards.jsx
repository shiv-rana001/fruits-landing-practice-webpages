import React from 'react'

const Cards = (props) => {
  return (
    <div className=''>
        <img src={props.image} alt="" />
        <h1 className='text-[18px] font-[500] '>{props.title}</h1>
        <p className='text-[16px] font-[400] opacity-[70%]'>{props.author}</p>
    </div>
  )
}

export default Cards