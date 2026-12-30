"use server"


import React from 'react'

export async function registerUser(previousState , formData){
const name = formData.get("name");
const email = formData.get("email");
if(!name || !email){
    return {
        error : "both field are required"
    }
}
   return {
    success: "Registration successful!",
  };
}

