import React from "react";
import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-16">
      
      {/* ================= MAIN FOOTER ================= */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* Brand */}
        <div>
          <h1 className="text-2xl font-bold text-white mb-4">
            Book Store
          </h1>
          <p className="text-sm leading-6">
            Your trusted online bookstore. Discover amazing books,
            courses, and learning resources all in one place.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h2>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-red-500 transition">About</Link></li>
            <li><Link to="/courses" className="hover:text-red-500 transition">Courses</Link></li>
            <li><Link to="/contact" className="hover:text-red-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Support
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-red-500 cursor-pointer transition">Help Center</li>
            <li className="hover:text-red-500 cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-red-500 cursor-pointer transition">Terms & Conditions</li>
            <li className="hover:text-red-500 cursor-pointer transition">FAQs</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-4">
            Newsletter
          </h2>
          <p className="text-sm mb-3">
            Subscribe to get latest updates.
          </p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter email"
              className="w-full px-3 py-2 rounded-l-md text-black focus:outline-none"
            />
            <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-r-md text-white">
              <FiMail />
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex space-x-4 mt-6 text-xl">
            <FiFacebook className="hover:text-red-500 cursor-pointer transition" />
            <FiInstagram className="hover:text-red-500 cursor-pointer transition" />
            <FiTwitter className="hover:text-red-500 cursor-pointer transition" />
          </div>
        </div>

      </div>

      {/* ================= BOTTOM ================= */}
      <div className="border-t border-gray-700 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Book Store. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;