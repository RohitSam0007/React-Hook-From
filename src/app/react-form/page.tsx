"use client"

import { useRouter } from 'next/navigation';
import React, { useState } from 'react'

function CreateProduct() {
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) =>{
        e.preventDefault();
        setLoading(true);
        console.log('Hello')

        try {
            const response = await fetch("/react-form/api", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({title, price, description})
            });
            console.log("The value of response is : ", response)

            if(response.ok){
                router.push("/products-db")
            }
        } catch (error) {
            console.log("Errors in Data Upload in form : ", error);
        }
        finally{
            setLoading(false);
        }

    }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-96 p-4 space-y-4 mx-auto mt-10 rounded-lg shadow-lg shadow-blue-400 border-t border-blue-800/70"
    >
      <label htmlFor="" className="text-white ">
        Title:
        <input
          type="text"
          className="block w-full p-2  border rounded-md border-gray-600 shadow-md shadow-gray-500"
          name="title"
          onChange={(e) => setTitle(e.target.value)}
        />
      </label>
      <label className="text-white">
        Price:
        <input
          type="number"
          className="block w-full p-2 border rounded-md border-gray-600 shadow-md shadow-gray-500"
          name="price"
          onChange={(e) => setPrice(e.target.value)}
        />
      </label>
      <label className="text-white">
        Description:
        <textarea
          className="block w-full p-2 border rounded-md border-gray-600 mb-3 shadow-md shadow-gray-500"
          name="description"
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>
      <button
        type="submit"
        className="block w-full my-2 p-2 bg-blue-500 rounded disabled:bg-gray-400 text-white font-bold"
        disabled={loading}
      >
        {loading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}

export default CreateProduct