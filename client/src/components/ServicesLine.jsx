import React from 'react'
import { description } from '../assets/assets'

const ServicesLine = () => {
  return (
    <div className='flex md:gap-4 gap-2 p-5 md:p-10 justify-center items-center flex-wrap'>
        {description.map((desc, id) => (
          <div key={id} className='flex flex-col gap-4 justify-center items-center mx-2 md:mx-20'>
            <img className='md:w-24 md:h-24 w-10 h-10' src={desc.image} alt='' />
            <p className='whitespace-pre-line text-center text-base'>{desc.name}</p>
          </div>
        ))}
    </div>
  )
}

export default ServicesLine
