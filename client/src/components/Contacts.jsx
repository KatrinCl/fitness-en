import React from 'react'

const Contacts = () => {

  const mapCenter = '34.0522,-118.2437'

  return (
    <div className='flex flex-col-reverse md:flex-row gap-6 p-5 md:p-10 w-full'>
      <div className='flex border border-gray-100 rounded-2xl h-[30vh] md:h-auto md:w-1/2'>
        <iframe
          src={`https://www.google.com/maps?q=${mapCenter}&hl=en&output=embed`}
          width='100%'
          height='100%'
          style={{ border: 0 }}
          allowFullScreen=''
          loading='lazy'
          referrerPolicy='no-referrer-when-downgrade'
        ></iframe>
      </div>
      <div className='flex flex-col gap-4'>
        <div className='flex flex-col md:grid grid-cols-2 gap-4'>
          <div className='bg-gray-800 flex flex-col gap-4 justify-between p-8 md:h-72 rounded-2xl'>
            <p className='text-white text-xl md:text-4xl font-normal'>ADDRESS</p>
            <p className='text-gray-400 text-base md:text-lg font-normal'>1234 Fitness Blvd, Los Angeles, CA 90028, USA</p>
          </div>
          <div className='bg-gray-800 flex flex-col gap-4 justify-between p-8 md:h-72 rounded-2xl'>
            <div className='flex flex-col gap-2'>
              <p className='text-white text-xl md:text-4xl font-normal'>PHONE</p>
              <p className='text-gray-400 text-base md:text-lg font-normal'>+1 (555) 123-4567</p>
            </div>

            <div className='flex flex-col gap-2'>
              <p className='text-white text-xl md:text-4xl font-normal'>E-MAIL</p>
              <p className='text-gray-400 text-base md:text-lg font-normal'>info@motionandmind.com</p>
            </div>
          </div>
        </div>
        <div className='bg-gray-800 flex flex-col gap-4 justify-between p-8 h-auto md:h-72 rounded-2xl'>
          <p className='text-white text-xl md:text-4xl font-normal'>HOURS OF OPERATION</p>
          <div className='flex flex-col md:flex-row gap-4 justify-between'>
            <div className='flex flex-col gap-2'>
              <p className='text-white text-base md:text-lg font-normal'>Weekdays:</p>
              <p className='text-gray-400 text-base md:text-lg font-normal'>7:00 AM - 11:00 PM</p>
            </div>
            <div className='flex flex-col gap-2'>
              <p className='text-white text-base md:text-lg font-normal'>Weekends and Holidays:</p>
              <p className='text-gray-400 text-base md:text-lg font-normal'>9:00 AM - 11:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contacts
