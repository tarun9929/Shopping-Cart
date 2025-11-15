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
        <div className="text-xl">
          <FaShoppingCart />
        </div>
      </nav>
    </>
  );
}

export default Appbar;
