"use client"

import React, { useState } from 'react'


const contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");
  const [message, setMessage] = useState("");

  const  formHandler =async (e)=>{
    e.preventDefault()
    try {
      const response =await fetch("/api/users",{method : "POST" ,headers: {"content-type" : "application/json"}, body : JSON.stringify({
        name,
        age,
        password,
        email
      })
     })
      const data =await response.json()
      if(!response.ok){
        throw new Error("request failed")
      }
      setMessage(data.message)
    } catch (error) {
      console.log(error)
      setMessage(error.message)
    }
  }

  return (
   <>
   <form onSubmit={formHandler}  className='w-1/2 flex justify-around px-auto '>
    <input type="text" placeholder='your name' name='name'value={name} onChange={(e)=>setName(e.target.value)} className='outline-none p-0.5 m-1'  />
    <input type="email" placeholder='type email' name='email' value={email} onChange={(e)=>setEmail(e.target.value)} className='outline-none p-0.5 m-1' />
    <input type="password" placeholder='password' name='password' value={password} onChange={(e)=>setPassword(e.target.value)} className='outline-none p-0.5 m-1' />
    <input type="number" placeholder='age' name='age' value={age} onChange={(e)=>setAge(e.target.value)} className='outline-none p-0.5 m-1' />
    <button type='submit' className='bg-amber-300 px-2 m-1.5 rounded-2xl'>submit</button>
   </form>
   <h2>{message}</h2>
   </>
  )
}

export default contact