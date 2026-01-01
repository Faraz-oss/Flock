import React from "react";

export default function Createevents() {
  return (
    <div className="text-center  my-10">
      <div className="space-y-6">
        <h1 className="text-4xl uppercase">volunteer cannot create events</h1>
        <p className="text-gray-400">
          Volunteers can view and sign up for events, <br /> but events can only be
          created by verified nonprofits.”
        </p>
        <button className="rounded-full text-white bg-pink-400 px-5 p-2 space-x-4">Signup</button>
      </div>
    </div>
  );
}
