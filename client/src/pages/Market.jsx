import React, { useContext, useEffect, useRef, useState } from 'react'
import { assets, productCategories } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import NavbarPage from '../components/NavbarPage'

const Market = () => {
  const { products, categories } = useContext(AppContext)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)

  const productsRef = useRef(null)

  const PRODUCTS_PER_PAGE = 6

  const handleCategoryChange = category => {
    setSelectedCategories(prev => (prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]))

    if (window.innerWidth < 1024) {
      setShowFilters(false)
    }
  }

  const filteredProducts = products.filter(product => selectedCategories.length === 0 || selectedCategories.includes(product.category))

  useEffect(() => {
    setCurrentPage(1)
  }, [selectedCategories])

  useEffect(() => {
    if (productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [currentPage])

  return (
    <div className='min-h-screen w-full'>
      <NavbarPage />
      <div className='px-2 md:px-10 mt-4 flex flex-col'>
        <div className='bg-gray-700 p-8 rounded-2xl flex justify-center'>
          <p className='text-white text-xl md:text-4xl font-normal'>
            <span className='font-semibold md:text-4xl text-xl'>Motion & Mind</span> Market
          </p>
        </div>
        <div className='flex flex-col md:flex-row px-4 mt-4 md:mt-10'>
          <div className='w-full lg:w-1/4'>
            <div className='lg:hidden mb-4'>
              <button onClick={() => setShowFilters(!showFilters)} className='border border-gray-300 px-4 py-2 rounded-lg text-gray-700 cursor-pointer'>
                Filters
              </button>
            </div>

            <div className={`bg-white ${showFilters ? 'block' : 'hidden'} lg:block`}>
              <ul className='space-y-4 text-gray-600'>
                {categories.map((category) => (
                  <li key={category._id} className='flex gap-3 items-center'>
                    <input type='checkbox' className='scale-125' onChange={() => handleCategoryChange(category.name)} checked={selectedCategories.includes(category.name)} />
                    {category.name}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <section className='w-full flex flex-col'>
            <div className='flex flex-col md:grid grid-cols-3' ref={productsRef}>
              {filteredProducts.slice((currentPage - 1) * PRODUCTS_PER_PAGE, currentPage * PRODUCTS_PER_PAGE).map(product => (
                <div key={product._id} className='flex flex-col gap-2 border border-gray-300 cursor-pointer hover:border-blue-900'>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>

            {filteredProducts.length > 0 && (
              <div className='flex items-center justify-center space-x-2 mt-10'>
                <button className='cursor-pointer'>
                  <img onClick={() => setCurrentPage(Math.max(currentPage - 1, 1))} src={assets.left_arrow_icon} alt='' />
                </button>
                {Array.from({ length: Math.ceil(filteredProducts.length / 6) }).map((_, index) => (
                  <button key={index} onClick={() => setCurrentPage(index + 1)} className={`w-10 h-12 flex  items-center justify-center border border-gray-300 rounded cursor-pointer ${currentPage === index + 1 ? 'bg-blue-100 text-blue-500' : 'text-gray-500'}`}>
                    {index + 1}
                  </button>
                ))}
                <button className='cursor-pointer'>
                  <img onClick={() => setCurrentPage(Math.min(currentPage + 1, Math.ceil(filteredProducts.length / 6)))} src={assets.right_arrow_icon} alt='' />
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  )
}

export default Market
