import { useState } from 'react'
import './App.css'
import Signup from './Pages/SignUp/Signup.jsx'
import TopContainer from './Pages/Header&Footer/TopContainer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <div className = "version">
        <p> <b>Versiunea - Navbar</b></p>
      </div>

        <TopContainer />
        <Signup />
    </div>
  )
}

export default App
