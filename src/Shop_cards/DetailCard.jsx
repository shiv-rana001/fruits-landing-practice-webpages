import React from 'react'

const DetailCard = (props) => {
  return (
    <div className=''style={{marginBottom:'20px'}}>
        <img src={props.image} alt="" />
        <h1 className='text-[24px] font-[500] '>{props.title}</h1>
        <p className='text-[20px] font-[400] opacity-[50%]'>{props.description}</p>
    </div>
  )
}

export default DetailCard