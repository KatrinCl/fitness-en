import React from 'react'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='w-full'>
      <hr className='text-gray-300 my-5' />
      <div className='flex flex-col gap-2 md:flex-row justify-between px-5 md:px-12'>
        <div className='flex flex-col gap-6'>
          <div className='flex gap-4'>
            <img className='md:w-10 md:h-10 w-8 h-8' src={assets.biceps1} alt='' />
            <h1 className='text-black font-semibold  md:text-4xl text-2xl'>Motion & Mind</h1>
          </div>

          <p className='text-gray-500 text-base'>1234 Fitness Blvd, Los Angeles, CA 90028, USA</p>

          <p className='text-gray-500 text-sm hidden md:block'>2012-2026 ©</p>
        </div>

        <div className='flex gap-4'>
          <img src={assets.tg} alt='' className='md:w-10 md:h-10 w-8 h-8 cursor-pointer' />
          <img src={assets.wt} alt='' className='md:w-10 md:h-10 w-8 h-8 cursor-pointer' />
          <img src={assets.vk} alt='' className='md:w-10 md:h-10 w-8 h-8 cursor-pointer' />
          <img src={assets.insta} alt='' className='md:w-10 md:h-10 w-8 h-8 cursor-pointer' />
        </div>

        <div className='flex flex-col gap-2'>
          <NavLink className='text-gray-500 text-base'>Services</NavLink>
          <NavLink className='text-gray-500 text-base'>Membership</NavLink>
          <NavLink className='text-gray-500 text-base'>Team</NavLink>
          <NavLink className='text-gray-500 text-base'>About Us</NavLink>
          <NavLink className='text-gray-500 text-base'>Shop</NavLink>
          <NavLink className='text-gray-500 text-base'>Contacts</NavLink>
        </div>
        <p className='text-gray-500 text-sm md:hidden'>2012-2026 ©</p>
      </div>
    </div>
  )
}

export default Footer
