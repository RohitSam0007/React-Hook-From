"use client"
import React from 'react'
import { useFormStatus } from 'react-dom'

function SubmitButton() {
    const {pending} = useFormStatus();
  return (
    <button 
        type='submit'
        className='block w-full p-2 text-white bg-blue-400 rounded-lg disabled:bg-gray-500 shadow-md shadow-green-400 cursor-pointer hover:bg-blue-500 hover:scale-95 transition-all ease-in-out duration-300'
        disabled={pending}
    >
        Submit
    </button>
  )
}

export default SubmitButton