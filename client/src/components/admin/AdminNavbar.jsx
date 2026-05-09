import { assets } from '../../assets/assets'
import React from 'react'
import { Link } from 'react-router-dom'

const AdminNavbar = () => {
  return (
    <div className='flex justify-between z-50 w-full p-5 md:p-10 bg-gray-800 text-white' >
      <Link to='/' className='flex gap-4 items-center cursor-pointer'>
        <img src={assets.biceps} alt='' className='w-10 h-auto' />
        <h1 className='text-white font-semibold md:text-4xl text-2xl'>Motion & Mind</h1>
      </Link>
    </div>
  )
}

export default AdminNavbar
