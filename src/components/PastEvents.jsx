import React from 'react';

export default function PastEvents() {
  return (
    <div className=' bg-[#A9C8C2E5] '>
        {/* Header */}
       <div className='max-w-6xl mx-auto space-y-8 p-4 md:p-6'>
         <div>
            <h1 className='uppercase text-center text-3xl md:text-4xl font-bold text-white'>
                past events
            </h1>
        </div>

        {/* First Row */}
        <div className='flex flex-col md:flex-row gap-8'>
            <div className='flex flex-col sm:flex-row gap-4 md:gap-6 w-full md:w-1/2'>
                <div className='flex justify-center sm:justify-start'>
                    <img src="/assets/images/past.png" alt="Event" className='w-full md:w-80 sm:w-48  h-48 object-cover rounded-lg' />
                </div>
                <div className='border-2 border-gray-200 p-4 md:p-5 rounded-lg flex-1 shadow-sm'>
                    <h1 className='text-xl md:text-2xl font-bold text-gray-800 mb-2'>Winter Food Drive 2025</h1>
                    <p className='text-gray-600 mb-1'>Completed Jan 15</p>
                    <p className='text-gray-800 font-semibold text-lg'>150 Volunteers</p>
                </div>
            </div>
            
            <div className='flex flex-col sm:flex-row gap-4 md:gap-6 w-full md:w-1/2'>
                <div className='flex justify-center sm:justify-start'>
                    <img src="/assets/images/holidy.png" alt="Event" className='w-full md:w-80 sm:w-48 h-48 object-cover rounded-lg' />
                </div>
                <div className='border-2 border-gray-200 p-4 md:p-5 rounded-lg flex-1 shadow-sm'>
                    <h1 className='text-xl md:text-2xl font-bold text-gray-800 mb-2'>Community Cleanup Day</h1>
                    <p className='text-gray-600 mb-1'>Completed Feb 10</p>
                    <p className='text-gray-800 font-semibold text-lg'>96 Volunteers</p>
                </div>
            </div>
        </div>

        {/* Second Row */}
        <div className='flex flex-col md:flex-row gap-8'>
            <div className='flex flex-col sm:flex-row gap-4 md:gap-6 w-full md:w-1/2'>
                <div className='flex justify-center sm:justify-start'>
                    <img src="/assets/images/cleanup.png" alt="Event" className='w-full md:w-80 sm:w-48 h-48 object-cover rounded-lg' />
                </div>
                <div className='border-2 border-gray-200 p-4 md:p-5 rounded-lg flex-1 shadow-sm'>
                    <h1 className='text-xl md:text-2xl font-bold text-gray-800 mb-2'>Holiday Gift Program</h1>
                    <p className='text-gray-600 mb-1'>Completed Jan 15</p>
                    <p className='text-gray-800 font-semibold text-lg'>150 Volunteers</p>
                </div>
            </div>
            
            <div className='flex flex-col sm:flex-row gap-4 md:gap-6 w-full md:w-1/2'>
                <div className='flex justify-center sm:justify-start'>
                    <img src="/assets/images/food.png" alt="Event" className='w-full md:w-80 sm:w-48 h-48 object-cover rounded-lg' />
                </div>
                <div className='border-2 border-gray-200 p-4 md:p-5 rounded-lg flex-1 shadow-sm'>
                    <h1 className='text-xl md:text-2xl font-bold text-gray-800 mb-2'>Winter Food Drive 2025</h1>
                    <p className='text-gray-600 mb-1'>Completed Dec 20</p>
                    <p className='text-gray-800 font-semibold text-lg'>250 Gifts Distributed</p>
                </div>
            </div>
        </div>
       </div>
    </div>
  )
}