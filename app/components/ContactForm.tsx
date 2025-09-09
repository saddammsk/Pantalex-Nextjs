'use client'
import React, { useState } from 'react'
import { Dialog } from '@headlessui/react'

const ContactForm = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    message: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setIsOpen(true)
    setFormData({
      name: '',
      email: '',
      number: '',
      message: ''
    })
  }

  return (
    <div>
      <form id="contact-form" onSubmit={handleSubmit}>
        <input 
          required 
          name="name" 
          type="text" 
          value={formData.name}
          onChange={handleChange}
          className="lg:text-xl outline-none font-light text-white placeholder:text-white pt-2.5 pl-2.5 pb-8 border-t-0 border-r-0 border-l-0 border-b border-gray-1400 w-full focus:ring-0" 
          placeholder="Your Name" 
        />
        <div className="grid md:my-11 my-5 md:grid-cols-2 grid-cols-1 gap-5">
          <input 
            required 
            name="email" 
            type="email" 
            value={formData.email}
            onChange={handleChange}
            className="lg:text-xl outline-none font-light text-white placeholder:text-white pt-2.5 pl-2.5 pb-8 border-t-0 border-r-0 border-l-0 border-b border-gray-1400 w-full focus:ring-0" 
            placeholder="Email address" 
          />
          <input 
            name="number" 
            type="number" 
            value={formData.number}
            onChange={handleChange}
            className="lg:text-xl outline-none font-light text-white placeholder:text-white pt-2.5 pl-2.5 pb-8 border-t-0 border-r-0 border-l-0 border-b border-gray-1400 w-full focus:ring-0" 
            placeholder="Phone Number (optional)" 
          />
        </div>
        <textarea 
          name="message"
          value={formData.message}
          onChange={handleChange}
          className="lg:text-xl mb-11 font-light outline-none text-white placeholder:text-white pt-2.5 pl-2.5 pb-8 border-t-0 h-[146px] border-r-0 border-l-0 border-b border-gray-1400 w-full focus:ring-0" 
          placeholder="Message"
        ></textarea>
        <button type="submit" className="flex transition-all duration-300 hover:bg-gray-200 cursor-pointer items-center justify-between text-base font-bold text-black bg-white rounded-full gap-[42px] min-w-[264px] py-4 px-8">Submit Request <img src="images/black-right-arrow.svg" alt="" /></button>
      </form>

      <Dialog
        open={isOpen}
        onClose={() => setIsOpen(false)}
        className="relative z-50"
      >
        <div className="fixed inset-0 bg-black/30" aria-hidden="true" />
        
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Dialog.Panel className="mx-auto max-w-[688px] rounded bg-brown-1000 py-16 px-14">
            <div className='flex items-center justify-center gap-8'>
            <div>
                <svg width="62" height="62" viewBox="0 0 62 62" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30.8333 56.6667C27.2597 56.6667 23.9014 55.9885 20.7583 54.6323C17.6153 53.276 14.8812 51.4354 12.5562 49.1104C10.2312 46.7854 8.39062 44.0514 7.03437 40.9083C5.67812 37.7653 5 34.4069 5 30.8333C5 27.2597 5.67812 23.9014 7.03437 20.7583C8.39062 17.6153 10.2312 14.8812 12.5562 12.5562C14.8812 10.2312 17.6153 8.39062 20.7583 7.03437C23.9014 5.67812 27.2597 5 30.8333 5C33.6319 5 36.2799 5.40903 38.7771 6.22708C41.2743 7.04514 43.5778 8.18611 45.6875 9.65L41.9417 13.4604C40.3056 12.4271 38.5618 11.6198 36.7104 11.0385C34.859 10.4573 32.9 10.1667 30.8333 10.1667C25.1069 10.1667 20.2309 12.1795 16.2052 16.2052C12.1795 20.2309 10.1667 25.1069 10.1667 30.8333C10.1667 36.5597 12.1795 41.4358 16.2052 45.4615C20.2309 49.4872 25.1069 51.5 30.8333 51.5C36.5597 51.5 41.4358 49.4872 45.4615 45.4615C49.4872 41.4358 51.5 36.5597 51.5 30.8333C51.5 30.0583 51.4569 29.2833 51.3708 28.5083C51.2847 27.7333 51.1556 26.9799 50.9833 26.2479L55.1812 22.05C55.6549 23.4278 56.0208 24.8486 56.2792 26.3125C56.5375 27.7764 56.6667 29.2833 56.6667 30.8333C56.6667 34.4069 55.9885 37.7653 54.6323 40.9083C53.276 44.0514 51.4354 46.7854 49.1104 49.1104C46.7854 51.4354 44.0514 53.276 40.9083 54.6323C37.7653 55.9885 34.4069 56.6667 30.8333 56.6667ZM27.2167 42.7167L16.2375 31.7375L19.8542 28.1208L27.2167 35.4833L53.05 9.58542L56.6667 13.2021L27.2167 42.7167Z" fill="white"/>
                </svg>
            </div>
            <div>
            <Dialog.Title className="text-2xl font-semibold leading-6 text-white mb-2">
            Request Submitted Successfully
            </Dialog.Title>
            <Dialog.Description className="text-[19px] text-white">
            Thank you! We’ve received your request and will get back to you shortly.
            </Dialog.Description>
            </div>

            </div>
       
         
          </Dialog.Panel>
        </div>
      </Dialog>
    </div>
  )
}

export default ContactForm