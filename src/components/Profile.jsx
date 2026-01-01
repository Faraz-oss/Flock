import React from "react";

export default function Profile() {
  return (
    <div className="w-full ">
      <div className="text-center text-3xl font-medium uppercase mb-8 text-[#66BFC9]">
        home / Volunteer Profile
      </div>
      <div className=" flex flex-col md:flex-row  gap-8 md:gap-10 mt-10 px-4 md:px-16 lg:px-24 xl:px-32 ">
        <div className="flex flex-col items-center">
          <img
            src="/assets/images/Maria.png"
            alt="Maria"
            className="w-40 h-40 md:w-48 md:h-48 object-cover"
          />
          <h1 className="text-center mt-4 text-xl font-medium">Maria amsdhs</h1>
        </div>

        <div className="hidden md:block h-40 w-px bg-gray-300"></div>

        <div className="md:flex-1 justify-center items-center ">
          <h1 className="text-2xl font-bold mb-2">About Me</h1>
          <p className=" mb-4">
            A short introduction written by the volunteer.
          </p>
          <p className="">
            I’m passionate about helping families, mentoring youth, and
            supporting community-driven causes. I’ve been volunteering for 3
            years and love being part of meaningful events.
          </p>
        </div>
      </div>
    </div>
  );
}
