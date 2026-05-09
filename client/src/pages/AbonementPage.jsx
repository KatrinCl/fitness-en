import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import NavbarPage from '../components/NavbarPage'

const AbonementPage = () => {
  const { abonementId } = useParams()
  const { abonements } = useContext(AppContext)

    const abonement = abonements.find(a => a._id === abonementId)
    
    if (!abonement) return <p>Membership not found</p>
  
  return (
    <div className='min-h-screen w-full'>
      <NavbarPage />
      <div className='flex flex-col px-2 md:px-10 mt-4'>
        <div className='bg-gray-700 p-8 rounded-2xl flex justify-center'>
          <p className='text-white text-xl md:text-4xl font-normal'>{abonement.name}</p>
        </div>
        <div className='bg-gray-700 p-8 rounded-2xl flex flex-col mt-4 md:mt-6'>
          <p className='text-white text-base md:text-xl font-semibold'>WHAT IS INCLUDED IN THE MEMBERSHIP:</p>
          <p className='text-gray-100 text-base mt-4 leading-10 whitespace-pre-line'>{abonement.composition}</p>
          <button className='text-white md:text-2xl font-semibold w-52 rounded bg-orange-500 p-2 mt-4'>{abonement.price} $</button>
        </div>
      </div>
    </div>
  )
}

export default AbonementPage
