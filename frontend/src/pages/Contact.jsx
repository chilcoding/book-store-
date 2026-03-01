import React, { useState } from "react";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Contact = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    alert("Message Sent Successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* ================= HERO SECTION ================= */}
      <div className="bg-linear-to-r from-indigo-600 to-purple-600 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
        <p className="max-w-2xl mx-auto text-lg">
          Have questions? We would love to hear from you.
        </p>
      </div>

      {/* ================= CONTACT SECTION ================= */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">

        {/* -------- Contact Form -------- */}
        <div className="bg-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-semibold mb-6">Send Us a Message</h2>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block mb-2 font-medium">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows="5"
                className="w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Write your message..."
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition duration-300"
            >
              Send Message
            </button>

          </form>
        </div>

        {/* -------- Contact Info -------- */}
        <div className="space-y-6">

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FiMail className="text-3xl text-indigo-600" />
            <div>
              <h3 className="font-semibold">Email</h3>
              <p>support@bookstore.com</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FiPhone className="text-3xl text-indigo-600" />
            <div>
              <h3 className="font-semibold">Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-md flex items-center gap-4">
            <FiMapPin className="text-3xl text-indigo-600" />
            <div>
              <h3 className="font-semibold">Address</h3>
              <p>Kolkata, India</p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Contact;