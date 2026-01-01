"use client";
import Image from "next/image";

export default function Events() {
  return (
    <section className="w-full bg-white py-16 px-4">
    
      {/* Heading */}
      <h2 className="text-center text-3xl font-semibold tracking-wide mb-12">
        UPCOMING EVENTS
      </h2>

      {/* Card */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch ">
        <div className="">
          <img src="/assets/images/fade.png" alt="" className="w-60" />
        </div>
        <div className=" w-full bg-teal-400   flex flex-col md:flex-row justify-evenly items-center text-white">
          <div className="">
            <h3 className="text-2xl font-semibold mb-3">
              Community Food Drive
            </h3>

            <p className="text-sm leading-relaxed mb-6">
              Join Us As We Sort, Pack, And Distribute <br />
              Food Boxes To Families In Need.
            </p>

            <button className="border border-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-teal-500 transition">
              Sign Up
            </button>
          </div>

          {/* Event Details */}
          <div className="md:w-1/3 mt-8 md:mt-0 text-sm space-y-3">
            <p>
              <span className="font-semibold">Volunteers Needed:</span> 25
            </p>
            <p>
              <span className="font-semibold">Date:</span> March 18, 2026
            </p>
            <p>
              <span className="font-semibold">Time:</span> 9:00 AM
            </p>
            <p>
              <span className="font-semibold">Location:</span> Downtown
              Community Center
            </p>
          </div>
        </div>
      </div>
<div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch mt-10 ">
        <div className=" w-full bg-white  flex flex-col md:flex-row justify-evenly items-center shadow-md ">
          <div className="">
            <h3 className="text-2xl font-semibold mb-3">
              Community Food Drive
            </h3>

            <p className="text-sm leading-relaxed mb-6">
              Join Us As We Sort, Pack, And Distribute <br />
              Food Boxes To Families In Need.
            </p>

            <button className="border border-black px-6 py-2 rounded-full text-sm hover:bg-white hover:text-teal-500 transition">
              Sign Up
            </button>
          </div>

          {/* Event Details */}
          <div className="md:w-1/3 mt-8 md:mt-0 text-sm space-y-3">
            <p>
              <span className="font-semibold">Volunteers Needed:</span> 25
            </p>
            <p>
              <span className="font-semibold">Date:</span> March 18, 2026
            </p>
            <p>
              <span className="font-semibold">Time:</span> 9:00 AM
            </p>
            <p>
              <span className="font-semibold">Location:</span> Downtown
              Community Center
            </p>
          </div>
        </div>
        <div className="">
          <img src="/assets/images/clothing.png" alt="" className="w-60" />
        </div>
      </div>
      
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-stretch mt-10 ">
        <div className="absolute left-0 hidden md:flex">
      <img src="/assets/images/roundedblue.png" alt=""  className="w-20"/>
    </div>
        <div className="">
          <img src="/assets/images/senior.png" alt="" className="w-60" />
        </div>
        <div className=" w-full bg-teal-400   flex flex-col md:flex-row justify-evenly items-center text-white">
          <div className="">
            <h3 className="text-2xl font-semibold mb-3">
              Community Food Drive
            </h3>

            <p className="text-sm leading-relaxed mb-6">
              Join Us As We Sort, Pack, And Distribute <br />
              Food Boxes To Families In Need.
            </p>

            <button className="border border-white px-6 py-2 rounded-full text-sm hover:bg-white hover:text-teal-500 transition">
              Sign Up
            </button>
          </div>

          {/* Event Details */}
          <div className="md:w-1/3 mt-8 md:mt-0 text-sm space-y-3">
            <p>
              <span className="font-semibold">Volunteers Needed:</span> 25
            </p>
            <p>
              <span className="font-semibold">Date:</span> March 18, 2026
            </p>
            <p>
              <span className="font-semibold">Time:</span> 9:00 AM
            </p>
            <p>
              <span className="font-semibold">Location:</span> Downtown
              Community Center
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
