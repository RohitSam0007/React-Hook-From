
import { getProduct } from "@/prisma-db";
import React from "react";
import { Product } from "../page";
import { notFound } from "next/navigation";
import EditProductForm from "./product-edit-form";
import { Metadata } from "next";

export const generateMetadata = async({params}: {params: Promise<{id:string}>}) : Promise<Metadata> =>{
  const {id} = await params;

  return {
    title: `Edit: Product ${id}`
  }
}

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product: Product | null = await getProduct(parseInt(id));

  if (!product) {
    notFound();
  }
  return <EditProductForm product={product} />;
}

