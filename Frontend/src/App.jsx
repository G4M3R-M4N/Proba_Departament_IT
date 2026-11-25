import { useState } from 'react'
import './App.css'
import Signup from './Pages/SignUp/Signup.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container">
      <Signup />
    </div>
  )
}

export default App
