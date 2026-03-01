import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { bookData } from "../assets/data.js";
import { searchContext } from "../context/SearchProvider.jsx";

const Courses = () => {

  const { search } = useContext(searchContext)

  const filterCourses = bookData.filter(items => items.bookName.toLocaleLowerCase().includes(search.toLocaleLowerCase()))
  return (
    <div className="px-6">

      {/* ================= HERO SECTION ================= */}
      <div className="mt-40 flex flex-col justify-center items-center space-y-5 text-center">

        <h1 className="font-bold text-5xl md:text-7xl 
        bg-linear-to-r from-indigo-600 to-red-600 
        bg-clip-text text-transparent">
          Explore All Our Courses
        </h1>

        <p className="w-full md:w-[70vw] text-gray-500">
          Explore our complete collection of expertly designed courses created
          to help you build skills, grow confidently, and achieve your goals.
          Whether you’re a beginner or advancing your expertise, our practical,
          easy-to-follow lessons and real-world projects make learning simple,
          flexible, and effective for every stage of your journey.
        </p>

        <Link to="/">
          <button className="bg-red-600 text-white px-6 py-2 rounded-lg mt-4 hover:bg-red-700 transition ">
            Back to Home
          </button>
        </Link>
      </div>

      {/* ================= COURSES SECTION ================= */}
      <div className="mt-20">

        <h2 className="text-3xl font-semibold mb-10 text-center">
          Explore Our Courses
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

          {
            filterCourses.length > 0 ? (
                filterCourses.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden flex flex-col"
                  >

                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.bookName}
                      className="w-full h-60 object-cover"
                    />

                    {/* Content */}
                    <div className="p-4 flex flex-col grow">

                      <h3 className="text-xl font-semibold mb-2">
                        {item.bookName}
                      </h3>

                      <p className="text-gray-600 text-sm mb-4 grow">
                        {item.description}
                      </p>

                      {/* Price + Button */}
                      <div className="flex items-center justify-between mt-auto">

                        <span className="text-lg font-bold text-indigo-600">
                          {item.price === 0 ? "Free" : `₹${item.price}`}
                        </span>

                        <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition">
                          Buy Now
                        </button>

                      </div>

                    </div>
                  </div>
                ))
            ) : (
              <div className="flex justify-center items-center">
                <h1 className="text-6xl font-semibold">Not courses Found </h1>
              </div>
            )
          }


        </div>
      </div>

    </div>
  );
};

export default Courses;