import { useState, useContext } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { backendUrl, AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AddTrainer = () => {
  const { trainers, setTrainers } = useContext(AppContext)

  const [image, setImage] = useState(null)
  const [name, setName] = useState('')
  const [field, setField] = useState('')

  const onSubmitHandler = async e => {
    e.preventDefault()

    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('name', name)
      formData.append('field', field)

      const { data } = await axios.post(backendUrl + '/api/team/add', formData)

      if (data.success) {
        toast.success(data.message)
        setTrainers(prev => [data.trainer, ...trainers])
        setImage(null)
        setName('')
        setField('')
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
      <div className='flex flex-col gap-2'>
        <h2 className='text-xl font-bold'>Add Trainer</h2>
        <p>Upload image</p>

        <label htmlFor='product-image'>
          <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt='' className='w-32 rounded cursor-pointer' />
          <input type='file' id='product-image' accept='image/*' hidden onChange={e => setImage(e.target.files[0])} />
        </label>
      </div>

      <div className='flex gap-12'>
        <div className='flex flex-col gap-6 w-80'>
          <input type='text' placeholder='Name' value={name} onChange={e => setName(e.target.value)} className='border p-2 rounded' />

          <textarea placeholder='Specialization' rows={5} value={field} onChange={e => setField(e.target.value)} className='border p-2 rounded resize-none' />
        </div>
      </div>

      <button className='bg-gray-800 text-white rounded p-3 w-40 cursor-pointer hover:bg-gray-700'>Add Trainer</button>
    </form>
  )
}

export default AddTrainer
