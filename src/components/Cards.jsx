"use client";

const features = [
  {
    id: 1,
    title: "Discover",
    description:
      "Lorem Ipsum Is Simply Dummy Text Of The Printing And",
    image: "/assets/images/card.png",
  },
  {
    id: 2,
    title: "Connect",
    description:
      "Lorem Ipsum Is Simply Dummy Text Of The Printing And",
    image: "/assets/images/card.png",
  },
  {
    id: 3,
    title: "Impact",
    description:
      "Lorem Ipsum Is Simply Dummy Text Of The Printing And",
    image: "/assets/images/card.png",
  },
];

export default function FeatureCards() {
  return (
    <section className=" py-20 w-full px-4 md:px-16 lg:px-24 xl:px-32">
      <div className="text-center mb-16">
        <p className="text-4xl font-semibold tracking-widest text-[#66BFC9] uppercase">
          Home / About Us
        </p>
      </div>

      <div className="">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              className="
                group
                 p-4 text-start shadow-md shadow-[#66BFC9]
                bg-white text-black
                transition-all duration-300
                hover:bg-[#66BFC9] hover:text-white hover:scale-105
              "
            >
              <div className="flex justify-start mb-4">
                <div
                  className="
                    w-14 h-14 flex items-center justify-center rounded-md
                    bg-gray-900
                    transition-all duration-300
                    group-hover:bg-black
                  "
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-7 h-7 object-contain"
                  />
                </div>
              </div>

              <h3 className="text-lg font-bold mb-2">
                {item.title}
              </h3>

              <p
                className="
                  text-sm leading-relaxed text-gray-600
                  transition-all duration-300
                  group-hover:text-white/90
                "
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
