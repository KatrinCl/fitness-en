import { useContext, useEffect, useState } from 'react'
import { AppContext } from '../../context/AppContext'
import { Navigate, Outlet } from 'react-router-dom'
import axios from 'axios'
import { backendUrl } from '../../context/AppContext'
import Loading from '../Loading'

const PrivateAdminRoute = () => {
  const { isAdmin, setIsAdmin } = useContext(AppContext)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const check = async () => {
      try {
        const { data } = await axios.get(`${backendUrl}/api/admin/check`, { withCredentials: true })
        setIsAdmin(data.success)
        setLoading(false)
      } catch (err) {
        setIsAdmin(false)
        setLoading(false)
      }
    }
    check()
  }, [])

  if (loading) return <Loading />

  return isAdmin ? <Outlet /> : <Navigate to='/admin/login' />
}

export default PrivateAdminRoute
