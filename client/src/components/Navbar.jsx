import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink } from 'react-router-dom'

const Navbar = ({ isTeamPage = false }) => {
  const [sticky, setSticky] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    window.addEventListener('scroll', () => {
      window.scrollY > 500 ? setSticky(true) : setSticky(false)
    })
  }, [])

  const navbarClasses = isTeamPage ? 'bg-gray-800 text-white' : ` ${sticky ? 'bg-gray-800/80 text-white' : 'text-white'}`

  return (
    <div className={`fixed flex justify-between z-50 w-full p-5 md:p-10 transition-all duration-300 ${navbarClasses}`}>
      <NavLink to='/' className='flex gap-4 items-center cursor-pointer'>
        <img className='md:w-10 md:h-10 w-8 h-8' src={assets.biceps} alt='' />
        <h1 className='text-white font-semibold md:text-4xl text-2xl'>Motion & Mind</h1>
      </NavLink>

      <button onClick={() => setOpen(!open)} className='md:hidden text-3xl text-white cursor-pointer'>
        ☰
      </button>

      <div className='md:flex gap-4 hidden'>
        <a href='/#services' className='text-white text-xl font-semibold'>
          Services
        </a>
        <NavLink to='/abonements' className='text-white text-xl font-semibold'>
          Membership
        </NavLink>
        <NavLink to='/team' className='text-white text-xl font-semibold'>
          Team
        </NavLink>
        <a href='/#about' className='text-white text-xl font-semibold'>About Us</a>
        <NavLink to='/market' className='text-white text-xl font-semibold'>
          Shop
        </NavLink>
        <a href='/#contacts' className='text-white text-xl font-semibold'>Contacts</a>
      </div>

      {open && (
        <div className='md:hidden mt-6 border rounded-xl p-10 flex flex-col gap-4 bg-gray-700/90 absolute top-10 left-0 right-0'>
          <a href='/#services' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            Services
          </a>
          <NavLink to='/abonements' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            Membership
          </NavLink>
          <NavLink to='/team' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            Team
          </NavLink>
          <a href='/#about' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            About Us
          </a>
          <NavLink to='/market' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            Shop
          </NavLink>
          <a href='/#contacts' className='text-white text-lg font-normal' onClick={() => setOpen(false)}>
            Contacts
          </a>
        </div>
      )}
    </div>
  )
}

export default Navbar
