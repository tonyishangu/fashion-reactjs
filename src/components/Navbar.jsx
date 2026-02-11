import React from "react";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between py-5 px-10">
      <div className="font-extrabold font-serif py- text-5xl">
        <h1>FASHION</h1>
      </div>
      <div className="flex flex-row justify-between gap-20">
        <ul className="flex flex-row justify-between gap-20 py-3 cursor-pointer">
          <li>CATALOGUE</li>
          <li>FASHION</li>
          <li>FAVOURITE</li>
          <li>LIFESTYLE</li>
        </ul>
          <button className="px-5 bg-black text-white rounded-lg cursor-pointer hover:bg-gray-800">SIGN UP</button>
      </div>
    </div>
  );
};

export default Navbar;
