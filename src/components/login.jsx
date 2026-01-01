"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Login() {
  return (
    <section className=" flex items-center justify-center  px-4 py-10   md:px-16 lg:px-24 xl:px-32 ">
      <div className="w-full  flex flex-col md:flex-row bg-white gap-15 overflow-hidden">
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-semibold text-start mb-5 roboto-serif">
            Welcome back!
          </h2>
          <p className="poppins pb-4">
            Enter your Credentials to access your account
          </p>
          <form className="space-y-3">
            <div>
              <label className="text-xs poppins font-medium  block mb-1">
                Email Address
              </label>
              <input
                type="email"
                className="w-full p-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="text-xs font-medium poppins  block mb-1">
                Password
              </label>
              <input
                type="password"
                className="w-full p-2.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
                placeholder="Create a password"
              />
            </div>

            <div className="flex items-start gap-2 mt-10">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 mt-0.5 cursor-pointer"
                id="terms"
              />
              <label
                htmlFor="terms"
                className="text-xs text-gray-600 poppins cursor-pointer"
              >
                Remember for 30 days
              </label>
            </div>

            <button
              type="submit"
              className="w-full  bg-[#A9C8C2] mt-5 text-white py-2.5 rounded-lg font-medium text-sm transition duration-200 shadow-sm  hover:shadow"
            >
              Login
            </button>
          </form>

          <div className="flex items-center my-4">
            <div className="flex-1 h-[0.5px] bg-gray-300"></div>
            <span className="px-3 text-gray-500 text-xs">Or </span>
            <div className="flex-1 h-[0.5px] bg-gray-300"></div>
          </div>

          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-1.5 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition duration-200 text-xs">
              <div className="relative w-4 h-4">
                <img src="/assets/images/google.png" alt=""                   sizes="16px"
/>
                  
                
              </div>
              <span className="text-gray-700 font-medium">Google</span>
            </button>

            <button className="flex-1 flex items-center justify-center gap-1.5 border border-gray-300 py-2 rounded-lg hover:bg-gray-50 transition duration-200 text-xs">
              <div className="relative w-4 h-4">
               <img src="/assets/images/apple.png" alt="" sizes="16px" />
                  
              </div>
              <span className="text-gray-700 font-medium poppins">Apple</span>
            </button>
          </div>

          <p className="text-center text-md mt-5 poppins ">
            Don’t have an account?
            <Link
              href="/loginsignup"
              className="text-[#EC2214] test-2xl cursor-pointer font-medium transition"
            >
              signup
            </Link>
          </p>
        </div>

        <div className="hidden md:flex w-full md:w-1/2 relative">
          <div className="relative w-full h-full">
            <img src="/assets/images/loginpic.png" alt=""sizes="(max-width: 768px) 100vw, 50vw"
 />
          </div>
        </div>
      </div>
    </section>
  );
}
