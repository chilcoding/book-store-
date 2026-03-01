import React, { useState, useEffect, useRef, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiSearch, FiX, FiMenu } from "react-icons/fi";
import { searchContext } from "../../context/SearchProvider";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sticky, setSticky] = useState(false)
  const {search,setSearch} = useContext(searchContext)

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const firstInputRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();

  /* ================= ROUTE BASED MODAL ================= */
  const showModal =
    location.pathname === "/login" ||
    location.pathname === "/register";

  const active =
    location.pathname === "/register" ? "signup" : "login";

  /* ================= SEARCH ================= */
  const handleSearch = () => {
    console.log("Search:", search);
    setSearch("");
    navigate("/courses")
  };

  /* ================= INPUT CHANGE ================= */
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  /* ================= FORM SUBMIT ================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (active === "signup" && !formData.fullName.trim()) {
      return alert("Full Name is required");
    }

    if (!formData.email.trim()) {
      return alert("Email is required");
    }

    if (!formData.password.trim()) {
      return alert("Password is required");
    }

    if (formData.password.length < 6) {
      return alert("Password must be at least 6 characters");
    }

    console.log("Form Submitted:", formData);

    setFormData({ fullName: "", email: "", password: "" });

    // Close modal by navigating home
    navigate("/");
  };

  /* ================= ESC CLOSE + AUTO FOCUS ================= */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        navigate("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    if (showModal && firstInputRef.current) {
      firstInputRef.current.focus();
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showModal, navigate]);


  useEffect(() => {
    const handleSticky = () => {
      if (window.scrollY > 0) {
        setSticky(true)
      } else {
        setSticky(false)

      }
    }

    window.addEventListener("scroll", handleSticky)
    return () => window.removeEventListener("scroll", handleSticky)

  }, [])
  return (
    <>
      {/* ================= NAVBAR ================= */}
      <div
        className={`fixed top-0 left-0 w-full z-50 flex justify-between
        items-center px-4 sm:px-6 md:px-8 py-4 transition-all duration-300
        ${sticky
            ? "bg-gray-200 shadow-lg"
            : ""
          }`}
      >
        <Link to="/">
          <h1 className="text-xl sm:text-2xl font-bold text-red-600 cursor-pointer">
            Book Store
          </h1>
        </Link>

        <ul className="hidden lg:flex items-center space-x-6 font-medium text-gray-600">
          <Link to="/"><li className="hover:text-red-600">Home</li></Link>
          <Link to="/about"><li className="hover:text-red-600">About</li></Link>
          <Link to="/courses"><li className="hover:text-red-600">Courses</li></Link>
          <Link to="/contact"><li className="hover:text-red-600">Contact</li></Link>
        </ul>

        <div className="flex items-center space-x-3 sm:space-x-4">
          {/* Search */}
          <div className="relative hidden sm:block">
            <input
              type="text"
              placeholder="Search books..."
              className="w-40 sm:w-48 md:w-56 border rounded-md py-2 px-4 pr-10 focus:outline-none focus:ring-2 focus:ring-red-400"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <FiSearch
              onClick={handleSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer"
            />
          </div>

          {/* Login Button */}
          <Link to="/login">
            <button className="bg-red-600 hover:bg-red-700 text-white px-3 sm:px-5 py-2 rounded-md transition">
              Login
            </button>
          </Link>

          {/* Mobile Icon */}
          <FiMenu
            className="lg:hidden text-2xl cursor-pointer"
            onClick={() => setMenuOpen(!menuOpen)}
          />
        </div>
      </div>

      {/* ================= AUTH MODAL ================= */}
      {showModal && (
        <div
          onClick={() => navigate("/")}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-md rounded-xl shadow-2xl p-6 sm:p-8 relative"
          >
            <FiX
              onClick={() => navigate("/")}
              className="absolute top-4 right-4 cursor-pointer"
              size={20}
            />

            {/* Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1 mb-6">
              <button
                onClick={() => navigate("/login")}
                className={`w-1/2 py-2 rounded-md font-semibold ${active === "login"
                  ? "bg-white shadow-md text-blue-600"
                  : "text-gray-500"
                  }`}
              >
                Login
              </button>

              <button
                onClick={() => navigate("/register")}
                className={`w-1/2 py-2 rounded-md font-semibold ${active === "signup"
                  ? "bg-white shadow-md text-red-600"
                  : "text-gray-500"
                  }`}
              >
                Signup
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
              {active === "signup" && (
                <input
                  ref={firstInputRef}
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="border rounded-lg p-2 focus:ring-2 focus:ring-red-400"
                />
              )}

              <input
                ref={active === "login" ? firstInputRef : null}
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border rounded-lg p-2 focus:ring-2 focus:ring-red-400"
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="border rounded-lg p-2 focus:ring-2 focus:ring-red-400"
              />

              <button
                type="submit"
                className={`mt-4 py-2 rounded-lg text-white font-semibold ${active === "login"
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-red-600 hover:bg-red-700"
                  }`}
              >
                {active === "login" ? "Login" : "Create Account"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ================= MOBILE MENU ================= */}
      {menuOpen && (
        <div className="fixed top-20 right-0 h-screen w-1/2 bg-white shadow-lg z-40">
          <ul className="lg:hidden font-medium text-gray-600 mt-10 space-y-3">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <li className="p-3 shadow-md hover:bg-blue-600 hover:text-white">Home</li>
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              <li className="p-3 shadow-md hover:bg-blue-600 hover:text-white">About</li>
            </Link>
            <Link to="/courses" onClick={() => setMenuOpen(false)}>
              <li className="p-3 shadow-md hover:bg-blue-600 hover:text-white">Courses</li>
            </Link>
            <Link to="/contact" onClick={() => setMenuOpen(false)}>
              <li className="p-3 shadow-md hover:bg-blue-600 hover:text-white">Contact</li>
            </Link>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;