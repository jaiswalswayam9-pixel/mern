import React from 'react'
import { useContext } from 'react'
import { TodoContext } from './context/TodoContext.jsx'

const shared = () => {
    const {arr}=useContext(TodoContext)
  return (
    <div>
      {arr.map(item => (
        <div key={item}>{item}</div>
      ))}
    </div>
  )
}

export default shared;
