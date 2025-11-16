import React, { useEffect } from "react";
import type { Product } from "@/Interface/Product";

interface p {
    discountedTotal: number,
    id: string,
    products: Product[],
    total: number,
    totalProducts: number,
    totalQuantity: number,
    userId: number,
}

interface ApiResponse {
    carts: p[],
    limit: number,
    skip: number,
    totel: number
}

export default function useDummyApiData() {
    const [data , setData] = React.useState<Product[]>([]);

    useEffect(() => {
        (async() => {
            const result = await fetch("https://dummyjson.com/carts");

            if(!result.ok) {
                throw Error("Can not get the data from api");
            }

            const jsonData = await result.json() as ApiResponse;

            jsonData.carts.forEach((element) => {
                setData((prev) => {
                    return [...prev , ...element.products]
                })
            });
        })()
    } , [])


    return data;
}