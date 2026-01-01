'use client';

import React from 'react';

const MeetingCard = () => {
  const cards = [
    {
      name: "Sarah Thompson",
      description: "Passionate About Building Purpose-Driven Communities",
      img: "/assets/images/Sarah.png"
      

    },
    {
      name: "Michael Chen",
      description: "Innovating Solutions for Social Impact",
      img: "/assets/images/michael.png"
    },
    {
      name: "Priya Sharma",
      description: "Driving Efficiency in Community Programs",
      img: "/assets/images/priya.png"
    },
    {
      name: "David Wilson",
      description: "Connecting People with Purpose",
      img: "/assets/images/david.png"
    }
  ];

  return (
    <div className="w-full px-4 md:px-16 lg:px-24 xl:px-32 mt-20">
      <div className="">
        
        {/* Simple Heading and Paragraph */}
        <div className="text-center mb-15">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Our Team</h2>
          <p className="text-gray-600">Meet the dedicated individuals who make it all possible</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, index) => (
            <div 
              key={index}
              className="group bg-gray-200 rounded-lg p-4 shadow border border-gray-100 
                        hover:bg-[#66BFC9] hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              {/* Rounded Image at Top */}
              <div className="flex justify-center -mt-12 mb-4">
                <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow 
                              group-hover:border-white transition-all duration-300">
                  <img 
                    src={card.img}
                    alt={card.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
              </div>
              
              {/* Content */}
              <div className="text-center pt-4">
                <h4 className="font-bold text-gray-900 text-lg group-hover:text-white transition-colors duration-300">
                  {card.name}
                </h4>
                <p className="text-gray-600 text-sm mt-2 group-hover:text-white transition-colors duration-300">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MeetingCard;