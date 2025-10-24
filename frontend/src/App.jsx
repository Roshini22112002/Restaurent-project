import React from 'react'
import Home from './components/Home'
import Navbar from './components/Navbar'
import Service from './components/Service'
import Category from './components/Category'
import Aboutus from './components/Aboutus'
import Contact from './components/Contact'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/service' element={<Service/>}></Route>
      <Route path='/category' element={<Category/>}></Route>
      <Route path='/about' element={<Aboutus/>}></Route>
      <Route path='/contact' element={<Contact/>}></Route>
      </Routes>
    </div>
  )
}

export default App
