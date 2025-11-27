import React from "react";

const Cards = (Props) => {
  return (
    <div className="w-72 bg-white rounded shadow p-2 m-4">
      <div className="relative">
        <img src={Props.image} alt="Zero Evo Earbuds" className="w-full h-48 object-cover rounded" />
        <div className="absolute bottom-0 left-0 w-full bg-linear-to-r from-indigo-700 to-indigo-400 text-white text-xs font-bold py-1 px-2 flex items-center">
          SPECIAL OFFER
          <span className="ml-auto flex items-center">
            <img src="https://pngimg.com/d/shocked_png.png" alt="Surprised Man" className="h-8 ml-2" />
          </span>
        </div>
      </div>
      <div className="mt-3 px-1 pb-1">
        <div className="text-black font-normal leading-tight text-[17px] truncate">{Props.title}</div>
        <div className="mt-1 text-orange-500 text-2xl font-semibold">Rs.{Props.price}</div>
        <div className="mt-1 flex items-center">
          <span className="text-gray-400 line-through text-sm mr-2">{Props.price}</span>
          <span className="text-black text-sm">-63%</span>
        </div>
      </div>
    </div>
  );
};

export default Cards;
