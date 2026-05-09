import React, { useState } from 'react'
import CallForm from './CallForm'

const Connection = () => {
  const [open, setOpen] = useState(false)

  return (
    <div className='flex p-5 md:p-10 items-center justify-center w-full'>
      <div className='flex flex-col justify-between bg-gray-700 rounded-2xl p-10 h-64'>
        <h2 className='text-xl md:text-4xl font-normal text-white'>Leave your request and we will contact you</h2>

        <div onClick={() => setOpen(true)} className='border border-white rounded-4xl md:rounded-full p-4 text-lg md:text-2xl md:w-1/2 m-auto text-white cursor-pointer text-center hover:scale-105 duration-300 transition-all'>
          Request a Call
        </div>
      </div>

      {open && <CallForm setOpen={setOpen} />}
    </div>
  )
}

export default Connection
