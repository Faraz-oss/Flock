import React from 'react'

export default function Form() {
  return (
    <div className='my-10 space-y-6'>
      <div className='flex justify-center items-center gap-6'>
         <div className="sm:col-span-4 w-1/3"> {/* Increased width for City */}
          <label htmlFor="city" className="block text-sm/6 font-medium text-gray-900">City</label>
          <div className="mt-2">
            <input id="city" type="text" name="city" autoComplete="address-level2" className="block w-full rounded-md bg-white px-4 py-2 text-lg text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600" />
          </div>
        </div>

        <div className="sm:col-span-2 w-1/3"> {/* Reduced width for Zip Code */}
          <label htmlFor="zip-code" className="block text-sm/6 font-medium text-gray-900">Zip Code</label>
          <div className="mt-2">
            <input id="zip-code" type="text" name="zip-code" autoComplete="postal-code" className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600" />
          </div>
        </div>
      </div>
      <div className='text-center text-gray-400'>
        <h1>This helps nonprofits match volunteers <br /> with nearby events.</h1>
      </div>
    </div>
  )
}