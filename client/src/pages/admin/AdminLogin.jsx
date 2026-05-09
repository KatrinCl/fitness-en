import { useContext, useState, useEffect } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { AppContext, backendUrl } from '../../context/AppContext'

const AdminLogin = () => {
  const { isAdmin, setIsAdmin } = useContext(AppContext)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const navigate = useNavigate()

  const onSubmitHandler = async e => {
    e.preventDefault()

    const res = await axios.post(backendUrl + '/api/admin/login', {
      email,
      password,
    })

    if (res.data.success) {
      setIsAdmin(true)
      navigate('/admin')
    }
  }

  useEffect(() => {
    if (isAdmin) {
      navigate('/admin')
    }
  }, [isAdmin])

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50'>
      <div className='max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow'>
        <div>
          <h2 className='mt-6 text-center text-3xl font-bold text-gray-900'>Login</h2>
          <p className='mt-2 text-center text-xl text-gray-700'>Motion & Mind</p>
        </div>

        <form className='mt-8 space-y-6' onSubmit={onSubmitHandler}>
          <input type='email' required placeholder='email' value={email} onChange={e => setEmail(e.target.value)} className='w-full border border-gray-300 px-3 py-3 rounded-md' />

          <input type='password' required placeholder='Password' value={password} onChange={e => setPassword(e.target.value)} className='w-full border border-gray-300 px-3 py-3 rounded-md' />

          <button type='submit' className='w-full py-3 text-white bg-gray-800 rounded-md hover:bg-gray-700 cursor-pointer'>
            Sign In
          </button>
        </form>
      </div>
    </div>
  )
}

export default AdminLogin
