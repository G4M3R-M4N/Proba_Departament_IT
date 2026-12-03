import "./Signin.css"
import { useState } from "react"    
import { NavLink } from "react-router-dom"

import InputContainer from "../InputStuff/InputContainer.jsx"
import InputContainerPassword from "../InputStuff/InputContainerPassword.jsx"

import MailIcon from '../../assets/MailIcon.svg'
import LockIcon from '../../assets/LockIcon.svg'


export default function Signin() {

    const [forgotPassword, setForgotPassword] = useState(false);

    const handleForgotPassword = () =>
    {
        setForgotPassword(!forgotPassword);
    }

    let activeContainer;

    if(!forgotPassword)
    {
        activeContainer = (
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
                <button onClick={handleForgotPassword}>
                    Forgot Password?
                </button>
                <p>No account? Press here to <NavLink to="/signup">sign up</NavLink></p>
            </div>
        </div>
        );
    }
    else
    {
        activeContainer = (
            <div className="signin-container">
                <p className="signin-text">Forgot Password</p>
                <div className = 'SigninInputWrapper'>
                    <InputContainer text="Email" image={MailIcon} setThing={() => {}} />
                </div>
                <div className = 'signinButtonWrapper'>
                    <button onClick={() => {console.log("Password Reset")}}>
                        Send
                    </button>
                </div>
                <div className = 'signinTextWrapper'>
                    <button onClick={handleForgotPassword}>
                        Back to Sign In
                    </button>
                </div>
            </div>
        );
    }

    return (
    <div className = "signin-page">
        {activeContainer}
    </div>
    );
}