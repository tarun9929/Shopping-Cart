import React from "react";
import type { Product } from "@/Interface/Product";
import { FaCartPlus } from "react-icons/fa";

function Card({ product }: { product: Product }) {
  return (
    <>
      <div className="rounded overflow-hidden shadow-lg">
        <img
          className="w-1/2 h-1/2 mx-auto"
          src={product.thumbnail}
          alt="Sunset in the mountains"
        />
        <div className="px-6 py-4">
          <p></p>
        </div>
        <div className="px-2 pt-4 pb-2 flex gap-1 wrap-normal flex-col lg:flex-row">
          <button className="bg-blue-500 w-full text-white py-2 flex flex-row-reverse gap-1 justify-center items-center cursor-pointer hover:scale-105 transition-all ease-in-out duration-150">
            <span className="text-[11px]">Add To Cart</span>
            <FaCartPlus />
          </button>
          <button className="bg-blue-500 w-full text-white py-2 flex flex-row-reverse gap-1 justify-center items-center cursor-pointer hover:scale-105 transition-all ease-in-out duration-150">
            <span className="text-[11px]">Buy Now</span>
            <FaCartPlus />
          </button>
        </div>
      </div>
    </>
  );
}

export default Card;
