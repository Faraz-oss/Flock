import React from 'react'

export default function Impact() {
  return (
    <div className='text-center py-10 space-y-8  w-full px-4 md:px-16 lg:px-24 xl:px-32 '>
      <div className='space-y-4'>
        <h2 className='text-2xl'>Our Impact</h2>
        <h1 className='text-3xl md:text-4xl font-bold'>Our Impact in Numbers</h1>
      </div>
      
      <div className='flex flex-wrap justify-center items-center gap-6 md:gap-10 bg-gray-100  p-6 md:p-8 rounded-xl shadow-lg'>
        {impactData.map((item, index) => (
          <div key={index} className='relative flex-1 '>
            {index < impactData.length - 1 && (
              <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 h-16 w-0.5 overflow-hidden">
                <div className="h-1/2 bg-white"></div>
                <div className="h-1/2 bg-gray-300"></div>
              </div>
            )}
            
            <h3 className='text-4xl md:text-5xl lg:text-4xl font-bold text-black mb-2'>
              {item.value}
            </h3>
            <p className='text-sm md:text-base text-gray-700 font-medium'>
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

const impactData = [
  { value: '500+', label: 'Volunteers Registered' },
  { value: '1,200+', label: 'Projects Completed' },
  { value: '150+', label: 'Hours Served' },
  { value: '15+', label: 'Events Organized' },
]