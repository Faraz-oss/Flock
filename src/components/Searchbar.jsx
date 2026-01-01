import React from 'react'

export default function Searchbar() {
  return (
 <div className='py-10 space-y-5 w-full px-4 md:px-16 lg:px-24 xl:px-32'>
    <div className='text-center'>
        <h1 className='uppercase font-bold poppins text-4xl text-[#66BFC9]'>
            home /blogs 
        </h1>
    </div>
      <div className="w-full max-w-sm mx-auto">
  <div className="flex">
    <input
      className="w-full bg-transparent placeholder:text-slate-400  text-sm p-2  border "
      placeholder="Search Blogs" 
    />
    <button
      className="bg-[#F68D6F] p-2 text-white px-5 "
      type="button"
    >
      Search
    </button> 
  </div>
</div>
 </div>
  )
}
