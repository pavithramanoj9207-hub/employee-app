import { useState } from 'react'

import './App.css'
import Reg from './components/Reg'
import Navbar from './components/Navbar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './components/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/r' element={<Reg/>}/>

    </Routes>
    </BrowserRouter>
      
  
    </>
  )
}

export default App
