import React from "react";
import { FaSearch } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";

const Navbar = () => {
  return (
    <>
      <div className="grid lg:grid-cols-3 bg-orange-400 w-full  py-2 place-items-center">
        <img className="mx-auto h-[50px]" src="https://lzd-img-global.slatic.net/us/domino/3b870cb043c7f8a9741cbf66329e294e.png" alt="" />
        <div className="flex bg-white h-10 items-center justify-center w-full ">
          <input type="search" placeholder="Search in Daraz" className="mx-auto" />
          <div
            className="flex justify-center </div>
 text-orange-300 bg-orange-200 p-2 h-full place-items-center">
            <FaSearch />
          </div>
        </div>
        <CiShoppingCart />

        <div></div>
      </div>
    </>
  );
};

export default Navbar;
