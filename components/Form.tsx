'use client'

import { crateCamps } from "@/utils/actions"
import { useActionState } from "react"

const Form = () => {
    const [message,formAction] = useActionState(crateCamps,null)
  return (
    <>
    {message && <p>{message}</p>}
    
    <form action={formAction}>
        Form
        <input 
        placeholder="Camping name"
        name="title"
        className="border"
        defaultValue={'liew'}
        />
        <input 
        placeholder="location"
        name="location"
        className="border"
        defaultValue={'sout lor'}
        />
        <button
        type="submit"
        >
        Submit
        </button>
   
    </form>
    </>
  )
}
export default Form