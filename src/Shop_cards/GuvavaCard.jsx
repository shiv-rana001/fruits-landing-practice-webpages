import React from 'react';

const GuvavaCard = (props) => {
  return (
    <div className='guvava_card'style={{marginTop:'20px'}}>
        {/* We use a template literal to combine default classes with custom ones */}
        <img 
          src={props.image} 
          alt={props.title} 
          className={`rounded-[8px] object-cover ${props.imgClass}`} 
        />
        <h1 className='text-[24px] font-[500]'>{props.title}</h1>
        <p className='text-[20px] font-[400] opacity-[50%]'>{props.description}</p>
        <p className='text-[20px] font-[400]'>{props.price}</p>
    </div>
  );
};

export default GuvavaCard;