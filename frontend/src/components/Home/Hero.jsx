import React from "react";
import bannerLogo from "../../assets/banner.jpg"
const Hero = () => {
    return (
        <div className=" mt-20 flex justify-between items-center">
            <div className="mx-auto">
                <h1 className="sm:text-xl md:text-6xl font-bold text-center ">Welcome to online <br /> <span className="uppercase text-red-600">Book Store</span></h1>
            </div>
            <img src={bannerLogo} alt="Banner Logo"
                className="w-1/2"
            />

        </div>
    );
};

export default Hero;