import React, { useContext } from 'react'
import { nameContext } from './NameContext'

function CompB() {
    const {name,age}=useContext(nameContext)
  return (
    <div className='border border-danger w-75'>
        <h1>compB</h1>
        <p>{name}</p>
        <p>{age}</p>
    </div>
  )
}

export default CompB