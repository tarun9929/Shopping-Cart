import React from "react";
import Card from "./Card";
import useDummyApiData from "@/Hooks/useDummyApiData";
import { nanoid } from "nanoid";

function CardList() {
  const data = useDummyApiData();

  return (
    <>
      <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 px-8 mt-8">
        {data?.map((product) => {
          product.id = nanoid();
          return (
            <div key={nanoid()}>
              <Card product={product} />
            </div>
          );
        })}
      </div>
    </>
  );
}

export default CardList;
