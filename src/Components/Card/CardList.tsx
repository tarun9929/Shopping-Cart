import React from "react";
import Card from "./Card";
import useDummyApiData from "@/Hooks/useDummyApiData";
import { nanoid } from "nanoid";

function CardList() {
  const data = useDummyApiData();

  return (
    <>
      <div className="grid grid-cols-4 gap-6 px-10 mt-8">
        {data?.map((product) => {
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
