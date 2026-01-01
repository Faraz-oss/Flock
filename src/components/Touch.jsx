import React from 'react';

export default function Touch() {
  return (
    <div className='max-w-6xl mx-auto p-6 md:p-8 my-12'>
      <div className='flex flex-col lg:flex-row gap-8 lg:gap-12'>
        
        {/* Left Side - Form */}
        <div className='lg:w-1/2'>
          <h2 className='text-3xl md:text-4xl font-bold text-gray-800 mb-3 poppins'>Get in Touch</h2>
          <p className='inter mb-3'>We are here for you! How can we help?</p>
          
          <form className='space-y-6'>
            {/* Name Field */}
            <div>
              <label htmlFor='name' className='block text-gray-700 mb-2'>
                Your Name
              </label>
              <input
                type='text'
                id='name'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                placeholder='Enter your name'
              />
            </div>

            {/* Email Field */}
            <div>
              <label htmlFor='email' className='block text-gray-700 mb-2'>
                Email Address
              </label>
              <input
                type='email'
                id='email'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all'
                placeholder='Enter your email'
              />
            </div>

            {/* Message Field */}
            <div>
            
              <textarea
                id='message'
                rows={5}
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none'
                placeholder='Type your message here...'
              />
            </div>

            {/* Submit Button */}
            <button
              type='submit'
              className='w-full md:w-auto px-8 py-3 bg-[#A9C8C2] text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300'
            >
              Submit
            </button>
          </form>
        </div>

        {/* Right Side - Image */}
        <div className='lg:w-1/2'>
          <div className='h-full rounded-lg overflow-hidden '>
            <img src="/assets/images/get.png" alt="" />
            
          </div>
        </div>

      </div>
    </div>
  );
}