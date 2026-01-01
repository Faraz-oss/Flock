import React from "react";

export default function User() {
  return (
    <div>
      <div className="text-center space-y-5">
        <h1 className="uppercase text-3xl text-[#66BFC9]">home / login</h1>
        <h1 className="text-2xl">Add user role selection</h1>
        <div className="space-x-10">
          <button className="rounded-full px-10 p-2 text-white bg-[#F68D6F]">Volunteer</button>
                    <button className="rounded-full px-5 p-2 text-white bg-[#F68D6F]">Official Organization</button>

        </div>
        <h1>
            Selection should affect user flow and profile type.
        </h1>
      </div>
    </div>
  );
}
