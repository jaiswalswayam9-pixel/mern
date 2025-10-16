import React from 'react'

const Demo = (text,todos) => {
  return (
    <div>
        {text}
        {JSON.stringify(todos,null,2)}
      <h1>Demo Component</h1>
    </div>
  )
}

export default Demo
