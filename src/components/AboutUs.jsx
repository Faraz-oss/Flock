import React from "react";

export default function AboutUs() {
  return (
    <section className=" py-16 w-full px-4 md:px-16 lg:px-24 xl:px-32">
      <div className=" flex flex-col md:flex-row items-center gap-8">
      <div className="w-full md:w-1/2 flex items-center justify-center bg-[#F68D6F] rounded-lg shadow-lg">
  <img
    src="/assets/images/happy.png"
    alt="Happy"
    className="w-full h-[559] object-contain"
  />
</div>

        <div className="w-full md:w-1/2">
          <h2 className="text-xl uppercase text-black mb-4">About Us</h2>
          <h3 className="text-3xl font-semibold mb-6">People Helping People</h3>
          <p className="text-gray-700 mb-4">
            My name is Gracie Wootton, and I’m currently 17 years old. Everyone calls me "Goose," 
            which is the partial inspiration behind the name of the organization. The other inspiration 
            comes from the flock of sheep in the parable of the lost 1 in the 99. Many of us embody 
            the fortunate 99 in the flock, with roofs over our heads and access to resources in the 
            necessary capacity. However, there are still some feeling lost. You can be lost in anything.
          </p>
          <p className="font-medium mb-2">In Addiction</p>
          <p className="font-medium mb-2">In Illness </p>
          <p className="font-medium mb-2">In Loneliness</p>
          <p className="font-medium mb-2">In Poverty</p>
          <p className="font-medium mb-2">In Resource Insecurity</p>
          <p className="font-medium mb-2">In Abuse</p>
          <p className="font-medium">And in so much more</p>
        </div>
      </div>
    </section>
  );
}
