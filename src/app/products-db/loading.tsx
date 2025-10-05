import React from 'react'

function ProductLoading() {
  return (
    <div className='flex h-screen items-center justify-center gap-9'>
        <div className='animate-spin h-32 w-32 rounded-full border-y-2  border-b-green-400 border-t-blue-400'></div>
        <h2 className='text-xl text-green-300'>Lodaing...</h2>
    </div>
  )
}

export default ProductLoading