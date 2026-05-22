import React from 'react'

const Card3 = (props) => {
  return (
    <div className='card3 mx-4 my-4' style={{marginBottom:'20px'}}>
        <img src={props.image} alt="" className='w-full aspect-[640/418] object-cover rounded-[8px] opacity-100' style={{marginBottom:'20px'}} />
        <h1 className='text-[24px] font-[500] '>{props.title}</h1>
        <p className='text-[20px] font-[400] opacity-[50%]'>{props.description}</p>
    </div>
  )
}

export default Card3