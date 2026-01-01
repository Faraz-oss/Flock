import React from 'react'

export default function Map() {
  return (
    <div className='my-10'>
      <div className='flex flex-col lg:flex-row  justify-center items-center gap-5 md:gap-8 w-full px-4 md:px-16 lg:px-24 xl:px-32'>
        {/* Map Image */}
        <div className='w-full  mb-6 '>
          <img 
            src="/assets/images/Map.png" 
            alt="Location Map" 
            className='w-full h-auto '
          />
        </div>
        
        {/* Content Section */}
        <div className='w-full lg:w-1/2 space-y-4 md:space-y-6 text-center lg:text-left'>
            <h1 className='uppercase text-xl md:text-2xl lg:text-3xl font-bold text-gray-800'>
                Location
            </h1>
            <p className='text-gray-600 text-base md:text-lg'>
                1234 Evergreen Street, Austin, TX 78701
            </p>
            <div className='flex flex-col sm:flex-row gap-3 md:gap-5 justify-center lg:justify-start'>
                <button className='bg-red-500 hover:bg-red-600 rounded-full px-5 py-2 md:py-3 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg'>
                    Google Maps 
                </button>
                <button className='bg-red-500 hover:bg-red-600 rounded-full px-5 py-2 md:py-3 text-white font-medium transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-lg'>
                    Get Directions 
                </button>
            </div>
        </div>
      </div>
    </div>
  )
}