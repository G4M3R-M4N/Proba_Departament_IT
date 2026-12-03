import "./Signin.css"
import { useState } from "react"    
import { NavLink } from "react-router-dom"

import InputContainer from "../InputStuff/InputContainer.jsx"
import InputContainerPassword from "../InputStuff/InputContainerPassword.jsx"

import MailIcon from '../../assets/MailIcon.svg'
import LockIcon from '../../assets/LockIcon.svg'


export default function Signin() {

    return (
    <div className = "signin-page">
        
        <div className="signin-container">

            <p className="signin-text">Bine ai revenit influencer IT!</p>
            
            <div className = 'SigninInputWrapper'>
                <InputContainer text="Email" image={MailIcon} setThing={() => {}} />
                <InputContainerPassword text="Password" image={LockIcon} setThing={() => {}} />
            </div>

            <div className = 'signinButtonWrapper'>
                <button onClick={() => {console.log("Logged In")}}>
                    Log In
                </button>
            </div>

            <div className = 'signinTextWrapper'>
                <p><NavLink to="/forgot-password">Forgot password</NavLink></p>
                <p>No account? Press here to <NavLink to="/signup">sign up</NavLink></p>
            </div>
        </div>
    </div>
    );
}