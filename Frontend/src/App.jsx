import { useState } from 'react'
import './App.css'
import Signup from './Pages/SignUp/Signup.jsx'
import Homepage from './Pages/Homepage/Homepage.jsx'
import Navbar from './Pages/Header&Footer/TopContainer.jsx'

function App() {
  const [count, setCount] = useState(0)

  const [isLoggedIn, setLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });

  const handleLoginSucces= () => {
    localStorage.setItem("isLoggedIn", "true");
    setLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setLoggedIn(false);
  };

  return (
    <div className="container">
      <div className = "version">
        <p> <b>Versiunea - Navbar</b></p>
      </div>
        <Navbar isLoggedIn = {isLoggedIn} onLogout = {handleLogout}/>
        <Homepage />
    </div>
  )
}

export default App
