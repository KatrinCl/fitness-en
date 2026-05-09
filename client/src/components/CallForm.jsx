import React, { useState } from 'react'
import toast from 'react-hot-toast'

const CallForm = ({ setOpen }) => {
  const [contactName, setContactName] = useState('')
  const [contactPhone, setContactPhone] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmitRequest = async event => {
    event.preventDefault()
    if (contactName && contactPhone) {
      setIsSubmitting(true)
      try {
        const submissionData = new FormData()
        submissionData.append('access_key', '27f49f85-61b3-40a9-ab8d-82ab671ba860')
        submissionData.append('contact_name', contactName)
        submissionData.append('contact_phone', contactPhone)
        submissionData.append('subject', 'New contact request from website')

        const apiResponse = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: submissionData,
        })

        const result = await apiResponse.json()

        if (result.success) {
          toast.success('Thank you! We will contact you soon.')
          setContactName('')
          setContactPhone('')
          setOpen(false)
        } else {
          toast.error('Submission error. Please try again later.')
        }
      } catch (error) {
        console.error('Submission error:', error)
        toast.error('Submission error. Please try again later.')
      } finally {
        setIsSubmitting(false)
      }
    } else {
      toast.error('Please fill in all fields')
    }
  }

  return (
    <div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
      <div className='bg-white p-8 rounded-2xl w-full max-w-md'>
        <h2 className='text-2xl font-bold text-gray-800 mb-6'>Request a Call Back</h2>
        <p className='text-gray-600 mb-4 text-sm'>Leave your details and we will call you back for consultation</p>
        <form onSubmit={handleSubmitRequest} className='flex flex-col gap-4'>
          <div className='mb-2'>
            <label className='text-gray-600 text-sm mb-2 block font-medium'>Your Name</label>
            <input type='text' name='clientName' value={contactName} onChange={e => setContactName(e.target.value)} placeholder='Enter your name' className='w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500' autoComplete='name' />
          </div>
          <div className='mb-4'>
            <label className='text-gray-600 text-sm mb-2 block font-medium'>Phone Number</label>
            <input type='tel' name='clientPhone' value={contactPhone} onChange={e => setContactPhone(e.target.value)} placeholder='+1 (___) ___-__-__' className='w-full border border-gray-300 px-4 py-3 rounded-lg focus:outline-none focus:border-blue-500' autoComplete='tel' />
          </div>
          <div className='flex gap-4 mt-2'>
            <button type='button' onClick={() => setOpen(false)} className='flex-1 border border-gray-300 text-gray-700 px-4 py-3 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors'>
              Cancel
            </button>
            <button type='submit' disabled={isSubmitting} className='flex-1 bg-gray-800 text-white px-4 py-3 rounded-lg cursor-pointer hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors'>
              {isSubmitting ? 'Submitting...' : 'Submit Request'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CallForm
