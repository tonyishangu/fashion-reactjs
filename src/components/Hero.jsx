import React from "react";
import HeroImage from "../assets/hero.png";

const Hero = () => {
  return (
    <div className="flex flex-row w-3/4 mx-auto bg-gray-200 h-auto rounded-2xl px-10 items-center justify-around mt-15">
      <div className="max-w-3xl">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-black">
          <span className="px-4 bg-white inline-block">LET'S</span> <br />
          EXPLORE <span className="px-4 inline-block bg-amber-300">
            UNIQUE
          </span>{" "}
          <br />
          CLOTHES.
        </h1>
        <p className="mt-6 text-lg md:text-lg text-gray-600">
          Live For Influential and Innovative Fashion
        </p>
        <button className="mt-8 bg-black text-white px-8 py-3 rounded-lg text-lg font-medium cursor-pointer hover:bg-gray-800 transition">
          Shop Now
        </button>
      </div>
      <div className="">
        <img src={HeroImage} alt="fashion" className="h-full object-cover" />
      </div>
    </div>
  );
};

export default Hero;
