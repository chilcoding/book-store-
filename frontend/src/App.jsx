import React from "react";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import Courses from "./pages/Courses";
import About from "./pages/About";
import Contact from "./pages/Contact";


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}  />
        <Route path="/about" element={<About/>}  />
        <Route path="/courses" element={<Courses/>}  />
        <Route path="/contact" element={<Contact/>}  />
      </Routes>

    </div>
  );
};

export default App;