import React from 'react'
import { useContext } from 'react'
import { AppContext, backendUrl } from '../../context/AppContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const TeamList = () => {
  const { trainers, fetchTrainers } = useContext(AppContext)

  const deleteTrainer = async id => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/team/delete/${id}`)
      if (data.success) {
        toast.success(data.message)
        await fetchTrainers()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <div>
      <p className='text-base'>Trainers List</p>
      <div className='flex flex-col gap-4 mt-4'>
        <div className='grid grid-cols-[1fr_1fr_1fr_0.5fr] items-center border bg-gray-100 text-sm p-2'>
          <b>Image</b>
          <b className='ml-2'>Name</b>
          <b>Specialization</b>
          <b>Action</b>
        </div>

        {trainers.map(trainer => (
          <div key={trainer._id} className='grid grid-cols-[1fr_1fr_1fr_0.5fr] items-center'>
            <img src={trainer.image} alt='' className='w-32' />
            <p className='ml-2'>{trainer.name}</p>
            <p>{trainer.field}</p>
            <p onClick={() => deleteTrainer(trainer._id)} className='flex items-center justify-center text-red-500 cursor-pointer'>
              X
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TeamList
