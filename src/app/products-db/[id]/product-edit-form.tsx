"use client";
import SubmitButton from "@/components/submit";
import { FormState, editProduct } from "@/actions/products";
import React, { useActionState } from "react";
import { Product } from "../page";



export default function EditProductForm({product}: {product: Product}) {
  

  const initialState: FormState = {
    errors: {},
  };

  const editProductWithId = editProduct.bind(null, product.id); 

  const [state, formAction, isPending] = useActionState(
    editProductWithId,
    initialState
  );

  return (
    <form
      action={formAction}
      className="max-w-96 p-4 space-y-4 mx-auto mt-10 rounded-lg shadow-lg shadow-blue-400 border-t border-blue-800/70"
    >
      <div>
        <label htmlFor="" className="text-white ">
          Title:
          <input
            type="text"
            className="block w-full p-2  border rounded-md border-gray-600 shadow-md shadow-gray-500"
            name="title"
            defaultValue={product.title}
          />
        </label>
        {state.errors.title && (
          <p className="text-red-400 font-semibold">{state.errors.title}</p>
        )}
      </div>

      <div>
        <label className="text-white">
          Price:
          <input
            type="number"
            className="block w-full p-2 border rounded-md border-gray-600 shadow-md shadow-gray-500"
            name="price"
            defaultValue={product.price}
          />
        </label>
        {state.errors.price && (
          <p className="text-red-400 font-semibold">{state.errors.price}</p>
        )}
      </div>

      <div>
        <label className="text-white">
          Description:
          <textarea
            className="block w-full p-2 border rounded-md border-gray-600 mb-3 shadow-md shadow-gray-500"
            name="description"
            defaultValue={product.description? product.description : ""}
          />
        </label>
        {state.errors.description && (
          <p className="text-red-400 font-semibold">
            {state.errors.description}
          </p>
        )}
      </div>
      {/* <SubmitButton /> */}
      <button
        type="submit"
        className="block w-full p-2 text-white bg-blue-400 rounded-lg disabled:bg-gray-700 shadow-md shadow-green-400 cursor-pointer hover:bg-blue-500 hover:scale-95 transition-all ease-in-out duration-300"
        disabled={isPending}
      >
        {isPending ? (
          <div className="animate-spin h-10 w-10 border-b-2 border-white rounded-full mx-auto"></div>
        ) : (
          "submit"
        )}
      </button>
    </form>
  );
}

