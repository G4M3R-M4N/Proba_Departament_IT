import "./Signin.css"
import { useState } from "react"    
import { NavLink, useNavigate } from "react-router-dom"

import InputContainer from "../InputStuff/InputContainer.jsx"
import InputContainerPassword from "../InputStuff/InputContainerPassword.jsx"

import MailIcon from '../../assets/MailIcon.svg'
import LockIcon from '../../assets/LockIcon.svg'


export default function Signin() {

    const [forgotPassword, setForgotPassword] = useState(false);
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const navigate = useNavigate();

    const handleSignin = async () =>
    {
        try{
            const response = await fetch("http://localhost:2007/login", 
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body:JSON.stringify({
                    email:email,
                    password: password
                })
            });

            const data = await response.json();

            if(response.ok)
            {
                console.log(data.message);
                localStorage.setItem("user", JSON.stringify(data.user));
                navigate('/');
            }
            else
            {
                console.log(data.message);
            }
        }
        catch(error)
        {
            console.error("Serverul C# nu functioneaza!!!!", error);
        }
    };

    const handleForgotPassword = () =>
    {
        setForgotPassword(!forgotPassword);
        console.log(localStorage.getItem("user"));
    }

    let activeContainer;

    if(!forgotPassword)
    {
        activeContainer = (
           <div className="signin-container">

            <p className="signin-text">Bine ai revenit influencer IT!</p>
            
            <div className = 'signinInputWrapper'>
                <InputContainer text="Email" image={MailIcon} setThing={setEmail} />
                <InputContainerPassword text="Password" image={LockIcon} setThing={setPassword} />
            </div>

            <div className = 'signinButtonWrapper'>
                <button onClick={handleSignin}>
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