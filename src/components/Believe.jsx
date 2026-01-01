'use client';

import React from 'react';

export default function Believe() {
  const values = [
    {
      id: 1,
      image: "/assets/images/compassion.png",
      title: "Compassion First",
      colors: {
        box: "",
      }
    },
    {
      id: 2,
      image: "/assets/images/Community.png",
      title: "Innovation Driven",
      colors: {
        box: "bg-[#66BFC9]",
      }
    },
    {
      id: 3,
      image: "/assets/images/Transparency.png",
      title: "Integrity Always",
      colors: {
        box: "",
      }
    },
    {
      id: 4,
      image: "/assets/images/community.png",
      title: "Community Focused",
      colors: {
        box: "bg-[#66BFC9]",
      }
    }
  ];

  return (
    <div className="relative w-full px-4 md:px-16 lg:px-24 xl:px-32 py-16 overflow-hidden">
      {/* Background Image با Relative/Absolute */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/assets/images/beliveback.png"
          alt="Background"
          className="w-full h-full object-cover"
        />
        {/* Overlay اگر image dark ہو */}
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10">
        <div className="text-center mb-12">
          <p className="text-white font-semibold uppercase tracking-wider mb-2">Our Values</p>
          <h2 className="text-4xl font-bold text-white mb-4">What We Believe In</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((item) => (
            <div 
              key={item.id} 
              className={`relative p-6 shadow-md ${item.colors.box} hover:shadow-lg transition-shadow backdrop-blur-sm bg-white/90`}
            >
              <div className="flex justify-center mb-5">
                <div className={`w-20 h-20 rounded-full ${item.colors.icon} flex items-center justify-center p-4`}>
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-12 h-12 object-contain"
                  />
                </div>
              </div>
              
              <h3 className={`text-lg font-bold text-center mb-3 ${item.colors.text}`}>
                {item.title}
              </h3>
              <p className="text-gray-700 text-center text-sm">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}