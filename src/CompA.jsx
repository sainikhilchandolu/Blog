import React from 'react'
import CompB from './CompB'

function CompA() {
  return (
    <div className='border border-danger w-75 p-4'>
        <h1>compA</h1>
        <CompB></CompB>
    </div>
  )
}

export default CompA