import React from 'react'
import Connection from '../components/Connection'
import NavbarPage from '../components/NavbarPage'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Team = () => {
  const { trainers } = useContext(AppContext)
  return (
    <div className='min-h-screen w-full'>
      <NavbarPage />
      <div className='px-2 md:px-10 mt-4 flex flex-col'>
        <div className='bg-gray-700 p-8 rounded-2xl flex justify-center'>
          <p className='text-white text-xl md:text-4xl font-normal'>OUR TEAM</p>
        </div>
        <div className='flex flex-col sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4 justify-center items-center w-full'>
          {trainers.map(trainer => (
            <div key={trainer._id} className='flex flex-col gap-2 md:my-4 items-center justify-center'>
              <div>
                <img src={trainer.image} alt='' className='w-70 h-98 md:w-82 md:h-120 rounded-2xl' />
                <div className='items-start flex flex-col gap-2 justify-start w-full mt-2'>
                  <p className='text-gray-800'>{trainer.name}</p>
                  <p className='text-gray-600 whitespace-pre-line'>{trainer.field}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-4 md:mt-20'>
          <Connection />
        </div>
      </div>
    </div>
  )
}

export default Team
