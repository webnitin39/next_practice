"use client"


import React, { useActionState } from 'react'
import { registerUser } from '../action'
import RajisterButton from '@/components/rajisterButton'



export default function Register () {
    const [state , formAction] = useActionState( registerUser, null)
  return (
    <div>
       <center> <h2>create account</h2></center>
        <form action={formAction} className='w-1/2 flex flex-col'>
            <input type="text" name='name' placeholder='your name'  className='outline-none'/>
            <input type="email" name='email' placeholder='your email' className='outline-none' />
           <RajisterButton/>
            {state?.error && <p className='text-3xl '>{state.error}</p>}
            {state?.success && <p className='text-3xl'>{state.success}</p>}

        </form>
    </div>
  )
}

