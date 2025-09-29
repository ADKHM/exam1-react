import React from 'react'

const Card = ({ img, title, price  }) => {
  return (
    <div>
        <div className='w-[270px]'>
            <div className='w-full h-[220px] bg-[#F5F5F5] flex justify-center items-center'>
              <img src={img} alt="bug" className='w-[190px] h-[190px] ' />
            </div>
            <button className='w-full h-12 bg-black py-3 text-center text-white'>Add to cart</button>
            <h1 className='font-medium text-base mt-4 '>{title}</h1>
            <span className='font-medium text-base text-[#DB4444] mt-2'>$ {price}</span>
          </div>
    </div>
  )
}

export default Card