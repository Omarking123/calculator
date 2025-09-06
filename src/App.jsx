import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Login from './Componets/Login/Login' 
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Register from './Componets/Register/Register';
import './App.css'
import { createBrowserRouter } from 'react-router-dom'
import Products from './Componets/Products/Products';
import Home from './Componets/Home/Home';
function App() {
 

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='login' element={<Login/>}/>,
        <Route path='Register' element={<Register/>}/>
        <Route path='Products' element={<Products/>}/>
        <Route path='*' element={<Home/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
