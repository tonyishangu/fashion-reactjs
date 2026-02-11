import React from "react";

const Navbar = () => {
  return (
    <div className="flex flex-row justify-between py-5 px-10">
      <div className="font-extrabold font-serif">
        <h1>FASHION</h1>
      </div>
      <div className="">
        <ul className="flex flex-row justify-between gap-20">
          <li>CATALOGUE</li>
          <li>FASHION</li>
          <li>FAVOURITE</li>
          <li>LIFESTYLE</li>
          <button className="py-3 px-5 bg-black text-white radius">SIGN UP</button>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
