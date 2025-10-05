
import { getProducts } from "@/prisma-db";

import React from "react";

import ProductsDetailsPage from "./product-details";

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string | null;
};

export const metadata = {
  title: "Product Dettails",
  description: "All Details about Product with brif description"
}

async function ProductDBPage({searchParams}: {searchParams: Promise<{query?:string}>}) {
    const {query} = await searchParams;
  const products: Product[] = await getProducts(query);

  return (
    <ProductsDetailsPage products={products} />
  );
}

export default ProductDBPage;
