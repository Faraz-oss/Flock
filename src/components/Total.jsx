import React from 'react'

export default function Total() {
  return (
    <div className='flex flex-wrap justify-center gap-4 p-4'>
      <div className='bg-[#A9C8C2]   shadow-md w-48 h-32 flex items-center justify-center'>
        <h1 className='text-white text-lg font-bold jost'>Total Volunteers</h1>
      </div>
      <div className='bg-[#A9C8C2]  rounded-md shadow-md w-48 h-32 flex items-center justify-center'>
        <h1 className='text-white text-lg font-bold jost text-center '>Total Hours Completed</h1>
      </div>
      <div className='bg-[#66BFC9]  rounded-md shadow-md w-50 h-32 flex items-center justify-center'>
        <h1 className='text-white text-lg font-bold jost'>Upcoming Events</h1>
      </div>
      <div className='bg-[#A9C8C2]  rounded-md shadow-md w-48 h-32 flex items-center justify-center'>
        <h1 className='text-white text-lg font-bold text-center jost'>Pending Volunteer Confirmations</h1>
      </div>
      
    </div>
  )
}