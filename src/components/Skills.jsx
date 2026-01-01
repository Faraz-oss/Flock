import React from 'react'

export default function Skills() {
  const skills = [
    { name: "Community Outreach", dotColor: "text-teal-600" },
    { name: "Event Setup", dotColor: "text-blue-600" },
    { name: "Child Mentorship", dotColor: "text-purple-600" },
    { name: "Fundraising", dotColor: "text-orange-600" },
    { name: "Admin Support", dotColor: "text-pink-600" }
  ]

  return (
    <div className=' relative max-w-6xl mx-auto py-12 space-y-8 px-4'>
      <div className="absolute right-0 hidden md:flex">
      <img src="/assets/images/rounded.png" alt=""  className="w-20"/>
    </div>
      <div className='text-center space-y-4'>
        <h1 className='uppercase text-xl tracking-wider text-gray-500'>Skills & Interests</h1>
        <h1 className='text-3xl md:text-4xl font-semibold text-gray-800'>List-style or tagged format</h1>
      </div>
      
      <div className='flex flex-wrap justify-center items-center max-w-5xl gap-4 md:gap-3'>
        {skills.map((skill, index) => (
          <div key={index} className='flex items-center space-x-3  hover:bg-gray-100 px-3 py-3  transition-all duration-300'>
            <span className={`text-3xl md:text-2xl font-bold ${skill.dotColor}`}>●</span>
            <p className='text-md md:text-mdr font-medium text-gray-700'>{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}