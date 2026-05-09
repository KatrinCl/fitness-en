import React from 'react'

const About = () => {
  return (
    <div className='flex flex-col md:flex-row gap-8 p-5 md:p-10 w-full'>
      <div className='flex flex-col gap-4 rounded-2xl p-10 bg-gray-700 md:w-1/3'>
        <h2 className='text-white font-semibold text-xl md:text-3xl'>Wide Range of Programs</h2>
        <hr className='border-gray-200 border-0.5' />
        <p className='text-white mt-5 text-base'>We offer diverse programs, from yoga to personal training, to meet the needs of every client.</p>
      </div>

      <div className='flex flex-col gap-4 rounded-2xl p-10 bg-gray-700 md:w-1/3'>
        <h2 className='text-white font-semibold text-xl md:text-3xl'>Professional Trainers</h2>
        <hr className='border-gray-200 border-0.5' />
        <p className='text-white mt-5 text-base'>Our certified trainers will help you achieve your goals and motivate you on your path to success.</p>
      </div>

      <div className='flex flex-col gap-4 rounded-2xl p-10 bg-gray-700 md:w-1/3'>
        <h2 className='text-white font-semibold text-xl md:text-3xl'>Modern Equipment</h2>
        <hr className='border-gray-200 border-0.5' />
        <p className='text-white mt-5 text-base'>We regularly update our equipment to provide our clients with the best training experience.</p>
      </div>
    </div>
  )
}

export default About
