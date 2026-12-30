"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'


export default function Navbar(){
    const pathName = usePathname();

  return (
    <div>
    <div className='w-full bg-gray-500 flex justify-around  font-semibold text-green-400 items-center'>
        <Link href="/" className={pathName === "/" ? "text-white font-bold" : ""} >Home</Link>
        <Link href="/about" className={pathName === "/about" ? "text-white font-bold" : ""} >About</Link>
        <Link href="/contact" className={pathName === "/contact" ? "text-white font-bold" : ""} >Contact</Link>
        <Link href="/shop" className={pathName === "/shop" ? "text-white font-bold" : ""} >Shop</Link>
        <Link href="/login" className={pathName === "/login" ? "text-white font-bold" : ""} >login</Link>


    </div>
    <div>{pathName}</div>
    </div>
  )
}

 