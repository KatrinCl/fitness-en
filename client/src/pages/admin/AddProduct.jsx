import { useState, useContext } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { backendUrl, AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'

const AddProduct = () => {
  const { categories, fetchProducts } = useContext(AppContext)

  const [image, setImage] = useState(null)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [quantity, setQuantity] = useState('')
  const [description, setDescription] = useState('')
  const [sertificate, setSertificate] = useState('')
  const [composition, setComposition] = useState('')
  const [form, setForm] = useState('')
  const [aim, setAim] = useState('')
  const [taste, setTaste] = useState('')
  const [country, setCountry] = useState('')

  const onSubmitHandler = async e => {
    e.preventDefault()

    try {
      const formData = new FormData()
      formData.append('image', image)
      formData.append('name', name)
      formData.append('category', category)
      formData.append('price', price)
      formData.append('quantity', quantity)
      formData.append('description', description)
      formData.append('sertificate', sertificate)
      formData.append('composition', composition)
      formData.append('form', form)
      formData.append('aim', aim)
      formData.append('taste', taste)
      formData.append('country', country)

      const { data } = await axios.post(backendUrl + '/api/product/add', formData)

      if (data.success) {
        toast.success(data.message)
        fetchProducts()
        setImage(null)
        setName('')
        setCategory('')
        setPrice('')
        setQuantity('')
        setDescription('')
        setSertificate('')
        setComposition('')
        setForm('')
        setAim('')
        setTaste('')
        setCountry('')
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
        <h2 className='text-xl font-bold'>Add Product</h2>
        <p>Upload image</p>

        <label htmlFor='product-image'>
          <img src={image ? URL.createObjectURL(image) : assets.upload_area} alt='' className='w-32 rounded cursor-pointer' />
          <input type='file' id='product-image' accept='image/*' hidden onChange={e => setImage(e.target.files[0])} />
        </label>
      </div>

      <div className='flex gap-12'>
        <div className='flex flex-col gap-6 w-80'>
          <input type='text' placeholder='Name' value={name} onChange={e => setName(e.target.value)} className='border p-2 rounded' />

          <select value={category} onChange={e => setCategory(e.target.value)} className='border p-2 rounded'>
            <option value=''>Select category</option>
            {categories.map(cat => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <input type='number' placeholder='Price' value={price} onChange={e => setPrice(e.target.value)} className='border p-2 rounded' />

          <input type='number' placeholder='Servings' value={quantity} onChange={e => setQuantity(e.target.value)} className='border p-2 rounded' />

          <input type='text' placeholder='Certificate' value={sertificate} onChange={e => setSertificate(e.target.value)} className='border p-2 rounded' />

          <textarea placeholder='Description (Markdown supported: use empty line for paragraphs, - for lists)' rows={8} value={description} onChange={e => setDescription(e.target.value)} className='border p-2 rounded resize-none' />
        </div>

        <div className='flex flex-col gap-6 w-80'>
          <textarea rows={7} placeholder='Composition' value={composition} onChange={e => setComposition(e.target.value)} className='border p-2 rounded' />

          <input type='text' placeholder='Form' value={form} onChange={e => setForm(e.target.value)} className='border p-2 rounded' />

          <input type='text' placeholder='Purpose' value={aim} onChange={e => setAim(e.target.value)} className='border p-2 rounded' />

          <input type='text' placeholder='Flavor' value={taste} onChange={e => setTaste(e.target.value)} className='border p-2 rounded' />

          <input type='text' placeholder='Country' value={country} onChange={e => setCountry(e.target.value)} className='border p-2 rounded' />
        </div>
      </div>

      <button className='bg-gray-800 text-white rounded p-3 w-40 cursor-pointer hover:bg-gray-700'>Add Product</button>
    </form>
  )
}

export default AddProduct
