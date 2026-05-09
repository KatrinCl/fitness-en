import React, { useContext, useState } from 'react'
import NavbarPage from '../components/NavbarPage'
import { useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import ReactMarkdown from 'react-markdown'

const ProductPage = () => {
  const { productId } = useParams()
  const { products } = useContext(AppContext)

  const product = products.find(p => p._id === productId)

  const [activeSection, setActiveSection] = useState('description')

  if (!product) return <p>Product not found</p>

  const handleSectionChange = section => setActiveSection(section)

  return (
    <div className='min-h-screen'>
      <NavbarPage />

      <div className='flex flex-col gap-6 mt-4 lg:mt-10 px-2 md:px-10'>
        <p className='text-2xl md:text-4xl font-bold'>{product.name}</p>

        <div className='flex flex-col md:flex-row gap-10 w-full'>
          <img className='w-full md:w-1/3 max-w-[450px] h-[52vh] md:h-[70vh] border border-gray-300 p-5 md:p-10' src={product.image} alt={product.name} />

          <div className='flex flex-col w-full gap-4 md:gap-6'>
            {product.taste && (
              <p className='text-base'>
                Flavors: <span className='text-gray-600'>{product.taste}</span>
              </p>
            )}

            <p className='text-2xl md:text-4xl font-bold'>{product.price} $</p>

            <div className='flex flex-col border-t border-gray-300 mt-2 md:mt-6'>
              <div className='flex justify-between px-2 py-4 border-b border-gray-300'>
                <p>Country</p>
                <p>{product.country}</p>
              </div>

              {product.aim && (
                <div className='flex justify-between px-2 py-4 border-b border-gray-300'>
                  <p>Purpose</p>
                  <p>{product.aim}</p>
                </div>
              )}

              <div className='flex justify-between px-2 py-4 border-b border-gray-300'>
                <p>Form</p>
                <p>{product.form}</p>
              </div>

              <div className='flex justify-between px-2 py-4 border-b border-gray-300'>
                <p>Servings</p>
                <p>{product.quantity}</p>
              </div>

              <div className='flex justify-between px-2 py-4 border-b border-gray-300'>
                <p>Certificate</p>
                <p>{product.sertificate}</p>
              </div>
            </div>

            <div className='inline-block'>
              <span onClick={() => handleSectionChange('composition')} className='text-blue-900 text-base px-2 md:text-lg font-semibold cursor-pointer hover:border-b-2 hover:border-blue-900 transition-all duration-300'>
                Go to composition
              </span>
            </div>
          </div>
        </div>

        <div className='flex gap-4 md:gap-10 border-b-2 border-gray-300 mt-2 md:mt-6 px-2 w-full justify-start whitespace-pre-line'>
          {['description', 'composition', 'getting'].map(sec => (
            <p
              key={sec}
              onClick={() => handleSectionChange(sec)}
              className={`text-base md:text-lg font-bold cursor-pointer pb-2 border-b-2 transition-all
              ${activeSection === sec ? 'border-blue-900 text-blue-900' : 'border-transparent hover:text-blue-900'}`}>
              {sec === 'description' ? 'DESCRIPTION' : sec === 'composition' ? 'COMPOSITION' : 'PURCHASE'}
            </p>
          ))}
        </div>

        <div className='flex flex-col text-gray-700 leading-relaxed px-2 whitespace-pre-line'>
          {activeSection === 'description' && (
            <div className='prose max-w-none text-gray-700 leading-relaxed'>
              <ReactMarkdown
                components={{
                  p: ({ node, ...props }) => <p className='mb-4' {...props} />,
                  li: ({ node, ...props }) => <li className='ml-4 list-disc mb-2' {...props} />,
                  h2: ({ node, ...props }) => <h2 className='text-xl font-semibold my-4' {...props} />,
                }}>
                {product.description}
              </ReactMarkdown>
            </div>
          )}

          {activeSection === 'composition' && (
            <div className='prose max-w-none'>
              <ReactMarkdown>{product.composition}</ReactMarkdown>
            </div>
          )}

          {activeSection === 'getting' && <p>Products can be purchased at our address: 1234 Fitness Blvd, Los Angeles, CA 90028, USA</p>}
        </div>
      </div>
    </div>
  )
}

export default ProductPage
