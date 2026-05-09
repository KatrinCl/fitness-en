import React from 'react'

const Services = () => {
  return (
    <div className='flex flex-col gap-4 md:gap-8 px-2 md:px-20 min-w-4/5'>
      {/* First row: one large block */}
      <div className='bg-gray-800 relative p-8 bg-cover bg-center h-96 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/p11.jpg)' }}>
        <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>PILATES STUDIO</p>
        <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
      </div>

      {/* Second row: 2 cards */}
      <div className='flex flex-col md:grid grid-cols-2 gap-4'>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/gym.jpg)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>GYM</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/group.jpg)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>GROUP PROGRAMS</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
      </div>

      {/* Third row: 3 cards */}
      <div className='flex flex-col md:grid grid-cols-[1fr_0.5fr_0.5fr] gap-4'>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/personal1.webp)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>PERSONAL TRAINING</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/sayna.jpg)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>SAUNA</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/bar.webp)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>FITNESS BAR</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
      </div>

      {/* Fourth row: 3 cards */}
      <div className='flex flex-col md:grid grid-cols-[0.5fr_0.5fr_1fr] gap-4'>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/salon.webp)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>BEAUTY SALON</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/market.webp)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>Motion & Mind - Market</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
        <div className='bg-gray-800 relative p-8 bg-cover bg-center h-80 rounded-2xl cursor-pointer' style={{ backgroundImage: 'url(/pool.webp)' }}>
          <p className='z-10 absolute text-white text-xl md:text-4xl font-semibold'>POOL</p>
          <div className='absolute inset-0 bg-black/30 pointer-events-none rounded-2xl'></div>
        </div>
      </div>
    </div>
  )
}

export default Services
