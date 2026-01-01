'use client';

import React from 'react';

const Testimonials = () => {
  return (
    <div className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What People Say
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Hear from community members, partners, and volunteers about their experiences
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden md:flex">
          <div className="md:w-1/3 p-8 flex items-center justify-center">
            <div className="relative">
              <div className="w-48 h-48 rounded overflow-hidden">
                <img 
                  src="/assets/images/testino.png"
                  alt="Sarah Johnson"
                  className="w-full h-full object-cover"
                />
              </div>
              <h1 className='text-center pt-5'>nicky </h1>
            </div>
          </div>

          <div className="md:w-2/3 p-8 md:p-10">
            <div className="relative mb-8">
              <span className="absolute -top-4 -left-2 text-7xl md:text-8xl text-black font-serif leading-none">
                "
              </span>
              
              <blockquote className="text-gray-700 text-lg md:text-xl pl-8 md:pl-10 pt-4 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut  aliquip ex ecommodo consequat. Duis aute irure dolor in reprehenderit
              </blockquote>
              
              <span className="absolute -bottom-8 right-4 text-7xl md:text-8xl text-black font-serif leading-none">
                "
              </span>
            </div>

            <div className="flex mb-6">
              {[...Array(5)].map((_, i) => (
                <svg 
                  key={i}
                  className="w-6 h-6 text-yellow-400 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              ))}
            </div>

          
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;