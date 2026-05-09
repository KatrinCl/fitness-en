import React, { useContext, useState } from 'react'
import { AppContext, backendUrl } from '../../context/AppContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const AbonementList = () => {

  const { abonements, fetchAbonements } = useContext(AppContext)
  const [editingId, setEditingId] = useState(null)
  const [newPrice, setNewPrice] = useState('')

  const deleteAbonement = async (id) => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/abonement/delete/${id}`)

      if (data.success) {
        toast.success(data.message)
        fetchAbonements()
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const updatePrice = async (id) => {
    try {

      const { data } = await axios.put(
        `${backendUrl}/api/abonement/update-price/${id}`,
        { price: newPrice }
      )

      if (data.success) {
        toast.success("Price updated")
        setEditingId(null)
        fetchAbonements()
      }

    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <div>

      <p className='text-xl font-semibold mb-6'>Memberships</p>

      <div className='grid md:grid-cols-3 gap-6'>

        {abonements.map((abonement) => (

          <div
            key={abonement._id}
            className='border rounded-xl p-6 shadow-sm hover:shadow-md transition'
          >

            <h2 className='text-lg font-bold mb-2'>
              {abonement.name}
            </h2>

            <p className='text-gray-600 mb-1'>
              Period: {abonement.period}
            </p>

            <p className='text-gray-600 mb-1'>
              Freeze: {abonement.freeze}
            </p>

            <p className='text-gray-600 mb-4 whitespace-pre-line'>
              {abonement.composition}
            </p>

            {/* Price */}
            <div className='flex items-center gap-3 mb-4'>

              {editingId === abonement._id ? (

                <>
                  <input
                    type="number"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    className='border p-1 rounded w-24'
                  />

                  <button
                    onClick={() => updatePrice(abonement._id)}
                    className='text-green-600 text-sm'
                  >
                    Save
                  </button>

                </>

              ) : (

                <>
                  <p className='text-xl font-semibold'>
                    {abonement.price} $
                  </p>

                  <button
                    onClick={() => {
                      setEditingId(abonement._id)
                      setNewPrice(abonement.price)
                    }}
                    className='text-blue-600 text-sm'
                  >
                    Edit
                  </button>
                </>

              )}

            </div>

            <button
              onClick={() => deleteAbonement(abonement._id)}
              className='text-red-500 text-sm'
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}

export default AbonementList