"use client";
import { useState } from "react";
import Image from "next/image";

const Blogs = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const blogs = [
    {
      id: 1,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communityfood.png", 
    },
    {
      id: 2,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communitydrive.png",
    },
    {
      id: 3,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communitylang.png",
    },
    {
      id: 4,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communityold.png",
    },
    {
      id: 5,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communityend.png",
    },
    {
      id: 6,
      title: "Community Food Drive – Making a Real Impact",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      date: "Dec 10, 2025",
      readTime: "4 min read",
      image: "/assets/images/communitytog.png",
    },
  ];

  const totalPages = 5;

  return (
    <section className="py-12 bg-white w-full px-4 md:px-16 lg:px-24 xl:px-32">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold jost text-gray-900">
            Community Blogs
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <div className="relative h-48 w-full">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                />

                <span className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-medium text-gray-700">
                  {blog.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex justify-between text-sm text-gray-500 mb-4">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-3">
                  {blog.title}
                </h2>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.description}
                </p>

                <div className="border-t border-gray-200 my-4"></div>

                <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Read More →
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-12 space-x-2">
          <button
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            disabled={currentPage === 1}
            className="w-10 h-10 border rounded-full"
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`w-10 h-10 rounded-full text-sm font-medium ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white"
                  : "border text-gray-600"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="w-10 h-10 border rounded-full"
          >
            &gt;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Blogs;
