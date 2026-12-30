
import React from 'react'
import { useFormStatus } from 'react-dom'

const RajisterButton = () => {
const {pending} = useFormStatus();
  return (
    <div>
        <button type='submit' > {pending ? "submitting" : "register"}</button>
    </div>
  )
}

export default RajisterButton