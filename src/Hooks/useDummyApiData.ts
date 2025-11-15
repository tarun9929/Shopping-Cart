import React, { useEffect } from "react";
import type { Product } from "@/Interface/Product";

interface p {
    discountedTotal: number,
    id: number,
    products: Product[],
    total: number,
    totalProducts: number,
    totalQuantity: number,
    userId: number,
}

export default function useDummyApiData() {
    const [data , setData] = React.useState<Product[]>([]);

    useEffect(() => {
        (async() => {
            const result = await fetch("https://dummyjson.com/carts");

            if(!result.ok) {
                throw Error("Can not get the data from api");
            }

            const jsonData = await result.json();

            // jsonData.carts.forEact((elm:p) => {
            //     setData((prev) => {
            //         return [...prev , ...elm.products]
            //     })
            // })

            jsonData.carts.forEach((element:p) => {
                setData((prev) => {
                    return [...prev , ...element.products]
                })
            });
        })()
    } , [])


    return data;
}