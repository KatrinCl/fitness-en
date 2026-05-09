import React, { useContext, useState } from 'react'
import { AppContext, backendUrl } from '../../context/AppContext'
import axios from 'axios'
import toast from 'react-hot-toast'

const ProductList = () => {
  const { products, fetchProducts } = useContext(AppContext)

  const [editingId, setEditingId] = useState(null)
  const [newPrice, setNewPrice] = useState('')

  const deleteProduct = async id => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/product/delete/${id}`)

      if (data.success) {
        toast.success(data.message)
        fetchProducts()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const updatePrice = async id => {
    try {
      const { data } = await axios.put(`${backendUrl}/api/product/update-price/${id}`, { price: newPrice })

      if (data.success) {
        toast.success('Price updated')
        setEditingId(null)
        fetchProducts()
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  return (
    <div>
      <p className='text-base'>Products List</p>

      <div className='flex flex-col gap-4 mt-4'>
        <div className='grid grid-cols-[0.5fr_1.8fr_0.5fr_1fr_0.5fr] items-center border bg-gray-100 text-sm p-2'>
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>

        {products.map(product => (
          <div key={product._id} className='grid grid-cols-[0.5fr_1.8fr_0.5fr_1fr_0.5fr] items-center'>
            <img src={product.image} alt='' className='w-32' />
            <p>{product.name}</p>
            <p>{product.category}</p>

            <div className='flex items-center gap-2'>
              {editingId === product._id ? (
                <>
                  <input type='number' value={newPrice} onChange={e => setNewPrice(e.target.value)} className='border p-1 rounded w-20' />
                  <button onClick={() => updatePrice(product._id)} className='text-green-600 text-sm'>
                    ✔
                  </button>
                </>
              ) : (
                <>
                  <p>{product.price} $</p>

                  <button
                    className='text-blue-600 text-sm cursor-pointer ml-2'
                    onClick={() => {
                      setEditingId(product._id)
                      setNewPrice(product.price)
                    }}>
                    ✏️ Edit
                  </button>
                </>
              )}
            </div>

            <p onClick={() => deleteProduct(product._id)} className='flex items-center justify-center text-red-500 cursor-pointer'>
              X
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ProductList
