import React from 'react'
import { useState, useContext } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { backendUrl, AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AddAbonement = () => {
  const { setAbonements } = useContext(AppContext)

  const [name, setName] = useState('')
  const [period, setPeriod] = useState('')
  const [composition, setComposition] = useState('')
  const [freeze, setFreeze] = useState('')
  const [price, setPrice] = useState('')

  const onSubmitHandler = async e => {
    e.preventDefault()

    try {
      const { data } = await axios.post(backendUrl + '/api/abonement/add', { name, period, composition, freeze, price })

      if (data.success) {
        toast.success(data.message)
        setAbonements(prev => [data.abonement, ...prev])
        setName('')
        setPeriod('')
        setComposition('')
        setFreeze('')
        setPrice('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <form onSubmit={onSubmitHandler} className='flex flex-col gap-5'>
      <div className='flex gap-12'>
        <div className='flex flex-col gap-6 w-96'>
          <input type='text' placeholder='Membership name' value={name} onChange={e => setName(e.target.value)} className='border p-2 rounded' />
          <input type='text' placeholder='Validity period' value={period} onChange={e => setPeriod(e.target.value)} className='border p-2 rounded' />
          <input type='text' placeholder='Freeze period' value={freeze} onChange={e => setFreeze(e.target.value)} className='border p-2 rounded' />
          <input type='number' placeholder='Price' value={price} onChange={e => setPrice(e.target.value)} className='border p-2 rounded' />
          <textarea placeholder='Description' rows={7} value={composition} onChange={e => setComposition(e.target.value)} className='border p-2 rounded resize-none' />
        </div>
      </div>

      <button className='bg-gray-800 text-white rounded p-3 w-52 cursor-pointer hover:bg-gray-700'>Add Membership</button>
    </form>
  )
}

export default AddAbonement
