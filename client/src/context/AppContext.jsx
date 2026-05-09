import { createContext, useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useEffect } from 'react'

export const AppContext = createContext()
export const backendUrl = import.meta.env.VITE_BACKEND_URL
axios.defaults.withCredentials = true

export const AppContextProvider = ({ children }) => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [trainers, setTrainers] = useState([])
  const [abonements, setAbonements] = useState([])
  const [isAdmin, setIsAdmin] = useState(false)

  const navigate = useNavigate()

  const fetchCategories = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/category/list')

      if (data.success) {
        setCategories(data.categories)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const fetchProducts = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/product/list')

      if (data.success) {
        setProducts(data.products)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const fetchTrainers = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/team/list')

      if (data.success) {
        setTrainers(data.trainers)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  const fetchAbonements = async () => {
    try {
      const { data } = await axios.get(backendUrl + '/api/abonement/list')

      if (data.success) {
        setAbonements(data.abonements)
      }
    } catch (error) {
      console.log(error)
      toast.error(error.message)
    }
  }

  useEffect(() => {
    ;(fetchCategories(), fetchProducts(), fetchTrainers(), fetchAbonements())
  }, [])

  const value = { products, setProducts, trainers, setTrainers, abonements, setAbonements, isAdmin, setIsAdmin, categories, setCategories, fetchProducts, fetchCategories, fetchTrainers, fetchAbonements }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
