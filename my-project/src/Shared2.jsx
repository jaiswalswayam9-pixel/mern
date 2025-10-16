import React, { useContext } from 'react'
import { TodoContext } from './context/TodoContext'

const shared2 = () => {
   const {setArr}=useContext(TodoContext)
  return (
    <div>
      <button onClick={()=>setArr(["changed","changed1"])}>Click</button>
    </div>
  )
}

export default shared2
