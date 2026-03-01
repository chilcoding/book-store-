import React, { useRef } from "react";
import { bookData } from "../../assets/data.js";
import { GrPrevious, GrNext } from "react-icons/gr";

const FreeBooks = () => {
  const sliderRef = useRef(null);

  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  return (
    <div>
      {/* Heading */}
      <div className="space-y-3 mb-10">
        <h1 className="text-4xl font-semibold">Free Books</h1>
        <p className="text-gray-500">
          Get access to our selected free books and start learning without spending a single rupee.
        </p>
      </div>

      {/* Slider */}
      <div className="relative">

        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto scroll-smooth no-scrollbar pb-4 snap-x snap-mandatory"
        >
          {bookData
            .filter((items) => items.type === "Free")
            .map((items) => (
              <div
                key={items.id}
                className="w-80 border rounded-lg shadow-sm hover:shadow-lg transition duration-300 h-[50vh] md:h-[44vh] lg:h-96 flex flex-col shrink-0 bg-white snap-start"
              >
                <img
                  src={items.image}
                  alt={items.bookName}
                  className="w-full h-[30vh] object-cover rounded-t-lg"
                />

                <div className="p-3 flex flex-col justify-between grow">
                  <div>
                    <h1 className="text-lg font-semibold">
                      {items.bookName}
                    </h1>
                    <p className="text-gray-500 text-sm line-clamp-3">
                      {items.description}
                    </p>
                  </div>

                  <div className="flex justify-between items-center mt-4">
                    <span className="text-green-600 font-bold">
                      ${items.price}
                    </span>
                    <button className="bg-green-600 px-4 py-1 rounded-md text-white hover:bg-green-700 transition">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>

        {/* Left Arrow */}
        <button
          onClick={scrollLeft}
          className="absolute top-1/2 -translate-y-1/2 left-2 bg-gray-300 shadow-md p-3 rounded-full hover:bg-gray-200 transition z-10"
        >
          <GrPrevious />
        </button>

        {/* Right Arrow */}
        <button
          onClick={scrollRight}
          className="absolute top-1/2 -translate-y-1/2 right-2 bg-gray-300 shadow-md p-3 rounded-full hover:bg-gray-200 transition z-10"
        >
          <GrNext />
        </button>

      </div>
    </div>
  );
};

export default FreeBooks;