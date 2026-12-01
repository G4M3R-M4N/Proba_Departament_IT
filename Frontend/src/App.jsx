import { useState } from 'react'
import './App.css'

import Signup from './Pages/SignUp/Signup.jsx'
import Homepage from './Pages/Homepage/Homepage.jsx'
import Navbar from './Pages/Header&Footer/Navbar.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import PageLayout from './Layouts/PageLayout.jsx'

function App() {
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path = '/' element = {<PageLayout/>}>
        <Route index element = {<Homepage/>}/>
        <Route path = 'signup' element = {<Signup/>} />
      </Route>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App
