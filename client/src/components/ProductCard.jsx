import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  return (
    <div className='flex flex-col gap-2 border border-gray-300 cursor-pointer hover:border-blue-900 items-center'>
      <Link to={`/product/${product._id}`}>
        <div className='flex flex-col justify-center items-center'>
          <img className='p-4 md:p-12 w-56 h-[32vh] md:w-96 md:h-[54vh]' src={product.image} alt='' />

          <div className='flex flex-col gap-2 m-4'>
            <p className='text-lg md:text-xl font-semibold'>{product.name}</p>
            <p className='text-lg md:text-xl font-bold'>{product.price} ₽</p>
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
