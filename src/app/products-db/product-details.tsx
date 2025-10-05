"use client"
import { removeProduct } from "@/actions/products";
import Link from "next/link";
import React from "react";
import { useOptimistic } from "react";
import { Product } from "./page";



function ProductsDetailsPage({products}: {products: Product[]}) {
  

  // takes 2 param: 1. initial state which we want to optimistially update 2. function determine how state update optimistically
  const [optimisticProducts, setOptimisticProducts] = useOptimistic(
    products,
    (currentProducts, productId) => {
      return currentProducts.filter((product) => product.id != productId);
    }
  );

  const removeProductById = async (productId: number) => {
    setOptimisticProducts(productId);
    await removeProduct(productId);
  };

  return (
    <div>
      <ul className="space-y-4 p-4">
        {optimisticProducts.map((product) => (
          <li
            key={product.id}
            className="p-4 bg-white shadow-md rounded-lg text-gray-700"
          >
            <h1 className="text-xl font-semibold">{product.title}</h1>
            <p>{product.description}</p>
            <p className="text-lg font-medium">{product.price}</p>

            <div className="py-3 flex gap-5">
              <Link
                href={`/products-db/${product.id}`}
                className="bg-green-400 px-4 py-1.5 rounded-lg cursor-pointer "
              >
                Edit
              </Link>
              <form action={removeProductById.bind(null, product.id)}>
                <button
                  type="submit"
                  className="bg-red-400 px-4 py-1.5 rounded-lg cursor-pointer "
                >
                  Delete
                </button>
              </form>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductsDetailsPage;
