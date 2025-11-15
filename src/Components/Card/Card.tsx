import React from "react";
import type { Product } from "@/Interface/Product";
import { FaCartPlus } from "react-icons/fa";

function Card(props: { product: Product }) {
  return (
    <>
      <div className="max-w-sm rounded overflow-hidden shadow-lg">
        <img
          className="w-full"
          src={props.product.thumbnail}
          alt="Sunset in the mountains"
        />
        <div className="px-6 py-4">
          <div className="font-bold text-xl mb-2">The Coldest Sunset</div>
          <p className="text-gray-700 text-base">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit.
            Voluptatibus quia, nulla! Maiores et perferendis eaque,
            exercitationem praesentium nihil.
          </p>
        </div>
        <div className="px-6 pt-4 pb-2 flex gap-3 flex-col">
          <button className="bg-blue-500 w-full text-white py-2 flex flex-row-reverse gap-3 justify-center items-center">
            <span>Add To Cart</span>
            <FaCartPlus />
          </button>
          <button className="bg-blue-500 w-full text-white py-2 flex flex-row-reverse gap-3 justify-center items-center">
            <span>Buy Now</span>
            <FaCartPlus />
          </button>
        </div>
      </div>
    </>
  );
}

export default Card;
