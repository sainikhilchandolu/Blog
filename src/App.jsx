import React from 'react'
import CompA from './CompA'
import { nameContext } from './NameContext'

function App() {
  const name="narendra"
  const age=20
  return (
    <nameContext.Provider value={{name,age}}>
      <div className='border border-danger w-50 p-4'>
        <h1>App</h1>
        <CompA></CompA>
      </div>
    </nameContext.Provider>
  )
}

export default App