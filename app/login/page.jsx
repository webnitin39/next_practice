"use client"
import { useRouter } from 'next/navigation'
import React from 'react'

const Login = () => {
    const router = useRouter();
    const loginHandler = ()=>{
      router.push("/dashboard")
    }
  return (
    <div>
        <div>login page </div>
        <button onClick={loginHandler} className='bg-blue-400 rounded-full text-2xl m-0.5 p-1 text-white uppercase'>
            login kare
        </button>
    </div>
  )
}

export default Login