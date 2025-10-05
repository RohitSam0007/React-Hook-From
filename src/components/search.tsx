import React from 'react'
import Form from "next/form"

function Search() {
  return (
    <Form action="/products-db" className="flex gap-2">
      <input
        type="text"
        name="query"
        placeholder="Search Products"
        className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-white "
      />

      <button
        type="submit"
        className="px-4 py-2 bg-fuchsia-400 rounded-lg hover:bg-fuchsia-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-white font-semibold"
      >Search</button>
    </Form>
  );
}

export default Search