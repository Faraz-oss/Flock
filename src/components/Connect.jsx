import React from 'react';
import { FiMail, FiMapPin, FiPhone, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

export default function ConnectWithUs() {
  const socialLinks = [
    { icon: <FiFacebook />, name: 'Facebook', color: 'hover:bg-blue-600' },
    { icon: <FiTwitter />, name: 'Twitter', color: 'hover:bg-sky-500' },
    { icon: <FiInstagram />, name: 'Instagram', color: 'hover:bg-pink-600' },
    { icon: <FiLinkedin />, name: 'LinkedIn', color: 'hover:bg-blue-700' }
  ];

  return (
    <div className='max-w-6xl mx-auto p-6 md:p-8 my-5'>
      <div className='text-center mb-10'>
        <h2 className='text-3xl md:text-4xl font-medium text-gray-800 mb-4 jost'>Connect With Us</h2>
        <p className='text-gray-600 max-w-2xl mx-auto'>Stay connected with us through various channels</p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8'>
        
        <div className='bg-[#66BFC9]  border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-blue-400 transition-all duration-300 group cursor-pointer'>
          <div className='flex flex-col items-center text-center'>
            <div className='w-14 h-14 bg-[#66BFC9] shadow-2xl shadow-gray-800 relative bottom-15 rounded-full flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors duration-300'>
              <FiMail className='text-2xl text-white group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-semibold text-white mb-2'>Email</h3>
            <a 
              href='mailto:alma.lawson@example.com' 
              className='text-white hover:text-blue-600 transition-colors duration-300'
            >
              alma.lawson@example.com
            </a>
          </div>
        </div>

        <div className='bg-[#66BFC9] border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-green-400 transition-all duration-300 group cursor-pointer'>
          <div className='flex flex-col items-center text-center'>
            <div className='w-14 h-14 bg-[#66BFC9] shadow-2xl shadow-gray-800 relative bottom-15 rounded-full flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors duration-300'>
              <FiMapPin className='text-2xl text-white group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-semibold text-white mb-2'>Address</h3>
            <p className='text-white'>north lloydbury</p>
          </div>
        </div>

        <div className='bg-[#66BFC9] border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-purple-400 transition-all duration-300 group cursor-pointer'>
          <div className='flex flex-col items-center text-center'>
            <div className='w-14 h-14 bg-[#66BFC9] shadow-2xl shadow-gray-800 relative bottom-15 rounded-full flex items-center justify-center mb-4 group-hover:bg-purple-500 transition-colors duration-300'>
              <FiPhone className='text-2xl text-white group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-semibold text-white mb-2'>Contact</h3>
            <a 
              href='tel:+4805550103' 
              className='text-white  transition-colors duration-300'
            >
              (480) 555-0103
            </a>
          </div>
        </div>

        {/* Follow Us Card */}
        <div className='bg-[#66BFC9] border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg hover:border-pink-400 transition-all duration-300 group cursor-pointer'>
          <div className='flex flex-col items-center text-center'>
            <div className='w-14 h-14 bg-[#66BFC9] shadow-2xl shadow-gray-800 relative bottom-15 rounded-full flex items-center justify-center mb-4 group-hover:bg-pink-500 transition-colors duration-300'>
              <FiInstagram className='text-2xl text-white group-hover:text-white transition-colors duration-300' />
            </div>
            <h3 className='text-lg font-semibold text-white mb-3'>Follow Us</h3>
            <div className='flex justify-center space-x-3'>
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href='#'
                  className={`w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center ${social.color} hover:text-white transition-all duration-300 text-gray-600 hover:scale-110`}
                  title={social.name}
                  aria-label={social.name}
                >
                  <span className='text-base'>{social.icon}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}