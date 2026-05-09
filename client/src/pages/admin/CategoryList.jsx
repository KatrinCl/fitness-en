import React from 'react'
import { useState } from 'react'
import { AppContext, backendUrl } from '../../context/AppContext'
import toast from 'react-hot-toast'
import axios from 'axios'
import { useContext } from 'react'

const CategoryList = () => {
  const {categories, setCategories} = useContext(AppContext)
  const [newCategory, setNewCategory] = useState('')

  const addCategory = async () => {
    try {
      const { data } = await axios.post(backendUrl + '/api/category/add', { name: newCategory })
      if (data.success) {
        toast.success('Category added')
        setCategories(prev => [...prev, data.category])
        setNewCategory('')
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const deleteCategory = async id => {
    try {
      const { data } = await axios.delete(`${backendUrl}/api/category/delete/${id}`)
      if (data.success) {
        setCategories(prev => prev.filter(cat => cat._id !== id))
        toast.success(data.message)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }


  return (
    <div className='p-6 max-w-xl'>
      <h2 className='text-2xl font-bold mb-4'>Categories Management</h2>

      <div className='flex gap-3 mb-6'>
        <input value={newCategory} onChange={e => setNewCategory(e.target.value)} className='border p-2 rounded w-full' placeholder='New category' />
        <button onClick={addCategory} className='bg-gray-800 text-white px-4 py-2 rounded cursor-pointer'>
          Add
        </button>
      </div>

      <ul className='space-y-2'>
        {categories.map(cat => (
          <li key={cat._id} className='flex justify-between items-center border p-2 rounded'>
            <span>{cat.name}</span>
            <button onClick={() => deleteCategory(cat._id)} className='text-red-600 cursor-pointer'>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CategoryList
