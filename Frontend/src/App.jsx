import { useState } from 'react'
import './App.css'

import SignupPage from './Pages/SignUp/Signup.jsx'
import Homepage from './Pages/Homepage/Homepage.jsx'
import SigninPage from './Pages/SigninPage/Signin.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import PageLayout from './Layouts/PageLayout.jsx'
import PageNotFound from './Pages/PageNotFound/PageNotFound.jsx'
import ProfilePage from './Pages/ProfilePage/ProfilePage.jsx'

function App() {
  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path = '/' element = {<PageLayout/>}>
        <Route index element = {<Homepage/>}/>
        <Route path = 'signup' element = {<SignupPage/>} />
        <Route path = 'signin' element = {<SigninPage/>} />
        <Route path = 'profile/:id' element = {<ProfilePage/>}/>
        <Route path = '*' element = {<PageNotFound/>}/>
      </Route>
    )
  )

  return (
    <RouterProvider router={router}/>
  )
}

export default App
