import React from "react";

export default function History() {
  return (
    <div className=" relative space-y-8">
      <div className="absolute left-0 hidden md:flex">
      <img src="/assets/images/roundedblue.png" alt=""  className="w-20"/>
    </div>
      <div className="text-center space-y-4">
        <h1 className="text-3xl">Volunteer History</h1>
        <h1 className="text-4xl font-semibold">A timeline-style section showing <br /> completed activities:</h1>
      </div>
     <div className=" w-full flex flex-col md:flex-row justify-center items-center gap-7">
         <div className="border px-6 p-2 border-gray-400">
        <h1>Food Drive</h1>
        <h1>Dec 2025 (5 hours)</h1>
      </div>
       <div className="border px-6 p-2 border-gray-400">
        <h1>Shelter Support </h1>
        <h1>Dec 2025 (3 hours)</h1>
      </div>
       <div className="border px-6 p-2 border-gray-400">
        <h1>Clothing Distribution</h1>
        <h1>Dec 2025 (4 hours)</h1>
      </div>
      <div className="border px-6 p-2 border-gray-400">
        <h1>Park Clean-Up </h1>
        <h1>Dec 2025 (2 hours)</h1>
      </div>
     </div>
      
    </div>
  );
}
