import React from 'react'

const Layout = () => {
  return (
    <div className=' p-4'>
      <div>Block element</div>
      <span>Inline-block 1</span>
      <span>Inline-block 2</span>



      <div className='hidden'>this is hidden</div>
      <div className='p-2 mt-2 bg-yellow-300 block'>this is visible</div>
    </div>
  )
}

export default Layout
