'use client'
import {useState } from "react"


const Counter = () => {
  const [count, setCoun] = useState(0)
  return (
    <div className="text-7xl gap-4">
    <button onClick={()=>setCoun(count-1)}>
        -
    </button>
    <span>{count}</span>
    <button onClick={()=>setCoun(count+1)}>
        +
    </button>
    </div>
    

  )
}
export default Counter