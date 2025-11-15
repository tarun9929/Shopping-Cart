import React from "react";
import { FaShoppingCart } from "react-icons/fa";
import { FaStoreAlt } from "react-icons/fa";

function Appbar() {
  return (
    <>
      <nav className="flex items-center justify-between px-6 py-3">
        <div>
          <div className="text-xl flex items-center gap-2 justify-center flex-row-reverse">
            <h1 className="font-display text-lg">Cart</h1>
            <FaStoreAlt />
          </div>
        </div>
        <div className="text-xl relative">
          <div className="bg-red-600 text-white rounded-full px-1 py-1 h-5 w-5 flex justify-center items-center text-center text-[11px] font-bold absolute -top-3 -right-2 cursor-pointer">
            1
          </div>
          <FaShoppingCart />
        </div>
      </nav>
    </>
  );
}

export default Appbar;
