import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import CardPost from './components/CardPost'

function App() {
  const [count, setCount] = useState(0)

  return (
  <div className='w-screen h-screen flex justify-center p-10'>
    <CardPost/>
  </div>
  )
}

export default App
