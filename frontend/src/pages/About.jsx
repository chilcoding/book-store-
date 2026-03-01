import React from "react";
import { bookData } from "../assets/data";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* ================= HERO SECTION ================= */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">About Our Book Store</h1>
        <p className="max-w-2xl mx-auto text-lg">
          Discover knowledge, imagination, and inspiration all in one place.
          We bring stories closer to you.
        </p>
      </div>

      {/* ================= STORY SECTION ================= */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        <div>
          <img
            src={bookData[0].image}
            alt="Book Store"
            className="rounded-2xl shadow-lg"
          />
        </div>

        <div>
          <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
          <p className="mb-4">
            Our bookstore started with a simple mission — to make books
            accessible to everyone. From free programming books to premium
            bestsellers, we believe reading should never stop.
          </p>
          <p>
            Built with passion and technology, our platform ensures a smooth,
            enjoyable, and inspiring reading experience.
          </p>
        </div>
      </div>

      {/* ================= MISSION SECTION ================= */}
      <div className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-10">Our Mission</h2>

          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-bold mb-3">📚 Quality Books</h3>
              <p>
                We provide carefully selected books for learners,
                professionals, and readers.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-bold mb-3">🚀 Easy Access</h3>
              <p>
                Simple browsing, quick checkout, and seamless experience.
              </p>
            </div>

            <div className="p-6 bg-gray-100 rounded-2xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-bold mb-3">❤️ Love for Reading</h3>
              <p>
                Encouraging people to read more and grow every day.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE US ================= */}
      <div className="py-16 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-6">Why Choose Us?</h2>
          <ul className="space-y-4 text-lg">
            <li>✔ Free and Paid Books Available</li>
            <li>✔ Secure Checkout</li>
            <li>✔ Fast Delivery</li>
            <li>✔ Modern User Experience</li>
          </ul>
        </div>
      </div>

    </div>
  );
};

export default About;