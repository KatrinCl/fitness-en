import React from 'react'
import NavbarPage from '../components/NavbarPage'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Abonements = () => {
  const { abonements } = useContext(AppContext)
  const navigate = useNavigate()
  return (
    <div className='min-h-screen w-full'>
      <NavbarPage />
      <div className='flex flex-col px-2 md:px-10 mt-4'>
        <div className='bg-gray-700 p-8 rounded-2xl flex justify-center'>
          <p className='text-white text-xl md:text-4xl font-normal'>MEMBERSHIP PLANS</p>
        </div>

        <div className='flex flex-col md:grid grid-cols-2 gap-4 md:gap-6 mt-4 md:mt-10 justify-center'>
          {abonements.map(abonement => (
            <div key={abonement._id} className='bg-gray-700 p-8 rounded-2xl flex flex-col gap-4'>
              <h2 className='text-lg md:text-2xl font-semibold text-white'>{abonement.name}</h2>
              <ul className='text-gray-300 list-disc list-inside'>
                <li>Weekdays 6:45 AM - 11:00 PM</li>
                <li>Sat, Sun and Holidays 8:00 AM - 10:00 PM</li>
              </ul>
              <h3 className='text-normal font-semibold text-white'>| Validity Period</h3>
              <ul className='text-gray-300 list-disc list-inside'>
                <li>{abonement.period}</li>
                <li>{abonement.freeze} freeze</li>
              </ul>
              <button onClick={() => navigate(`/abonements/${abonement._id}`)} className='flex gap-4 border rounded-2xl text-gray-300 items-center max-w-32 p-2 cursor-pointer hover:bg-gray-400/20'>
                Learn More
                <img className='w-2' src={assets.right_arrow_icon} alt='' />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Abonements
