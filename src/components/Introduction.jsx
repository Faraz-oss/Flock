import React from "react";

export default function Introduction() {
  return (
    <div className="py-6 md:py-10 lg:py-12">
      <div className="text-center text-white bg-[#A9C8C2]  space-y-4 md:space-y-5 lg:space-y-6 p-4 sm:p-5 md:p-6 lg:p-8  mx-auto">
        <h1 className="uppercase text-xl sm:text-xl md:text-2xl poppins font-semibold">
          About Me
        </h1>
        
        <h1 className="capitalize text-md sm:text-xl md:text-2xl lg:text-3xl jost font-bold leading-tight">
          A short introduction written by{" "}
          <span className="block sm:inline">the volunteer.</span>
        </h1>
        
        <p className="capitalize text-base sm:text-lg md:text-sm poppins leading-relaxed max-w-3xl lg:max-w-4xl mx-auto px-2 sm:px-0">
          The Hope Community Network is dedicated to supporting underserved
          families through food distribution, education programs, and community
          support initiatives. Our mission is to build a stronger, more
          connected community where every individual has access to essential
          resources and opportunities for growth.
        </p>
      </div>
    </div>
  );
}