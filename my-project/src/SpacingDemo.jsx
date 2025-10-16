import React from 'react'

const SpacingDemo = () => {
  return (
    <div className='p-8 bg-green-100'>
      <div className='p-4 bg-blue-200 mb-4'>Padding all sides</div>
      <div className='px-4 py-2 bg-blue-300 mb-4'>paddingHorizontal and paddingVertical</div>
      <div className='pt-8 bg-blue-400 mb-4'>individual side padding</div>
      <div className='m-4 p-4  bg-blue-500 mb-4'>margin all sides</div>
      <div className='mx-auto w-64 p-4 bg-blue-600 mb-4'>Center</div>
    </div>
  )
}

export default SpacingDemo
