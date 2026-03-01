import React from "react";
import Navbar from "../components/Home/Navbar";
import Hero from "../components/Home/Hero";
import Footer from "../components/Home/Footer";
import FreeBooks from "../components/Home/FreeBooks";

const Home = () => {
  return (
    <div>
      <section className="min-h-screen space-y-10">
        <Hero />
        <FreeBooks/>


      </section>
      <Footer />
    </div>
  );
};

export default Home;