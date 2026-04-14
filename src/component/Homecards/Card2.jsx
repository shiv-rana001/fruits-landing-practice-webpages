import React from 'react'

const Card2 = (props) => {
  return (
    <div className='card2' style={{marginTop:'20px'}}>
        <h1 className='text-[24px] font-[500] '>{props.title}</h1>
        <p className='text-[20px] font-[400] opacity-[50%]'>{props.description}</p>
    </div>
  )
}

export default Card2