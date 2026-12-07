import "./Signup.css"
import { useState } from "react"    
import InputContainer from "../InputStuff/InputContainer.jsx"
import InputContainerPassword from "../InputStuff/InputContainerPassword.jsx"

import FullNameIcon from '../../assets/FullNameIcon.svg'
import MailIcon from '../../assets/MailIcon.svg'
import PhoneIcon from '../../assets/PhoneIcon.svg'
import LockIcon from '../../assets/LockIcon.svg'
import UsernameIcon from '../../Assets/UsernameIcon.svg'
import { useNavigate } from "react-router-dom"


export default function Signup() {

    const navigate = useNavigate();

    const [rememberName, setRememberName] = useState();
    const [username, setUsername] = useState();
    const [rememberPhone, setRememberPhone] = useState();
    const [rememberEmail, setRememberEmail] = useState();
    const [rememberPassword, setRememberPassword] = useState();
    const [rememberConfirmPassword, setRememberConfirmPassword] = useState();

    const [error, setError] = useState("");

    const handleSignup = async(e) =>
    {
        e.preventDefault();
        setError("");

        if(rememberPassword !== rememberConfirmPassword)
        {
            setError("Parolel nu coincid");
            return;
        }

        try
        {
            const response = await fetch("http://localhost:2007/signup", {
            method : "POST", 
            headers :{
                "Content-Type" : "application/json",
            },
            body: JSON.stringify({
                    fullName : rememberName,
                    username : username,
                    phoneNumber: rememberPhone,
                    email: rememberEmail,
                    password: rememberPassword
                }),
        });
        
        const data = await response.json();
        
        if(!response.ok)
        {
            setError(data.message);
            return;
        }

        navigate("/signin");
        }

        catch(err)
        {
           setError("Serverul nu raspunde")
        }
        
    };

    return (
    <div className = "signup-page">
        
        <div className="signup-container">

            <p className="signup-text">Pregatit sa devii influencer IT?</p>
            
            <div className = 'inputs-wrapper'>
                <InputContainer text="Full Name" image={FullNameIcon} setThing={setRememberName} />
                <InputContainer text="User Name" image= {UsernameIcon} setThing={setUsername}/>
                <InputContainer text="Phone Number" image={PhoneIcon} setThing={setRememberPhone} />
                <InputContainer text="Email" image={MailIcon} setThing={setRememberEmail} />
                <InputContainerPassword text="Password" image={LockIcon} setThing={setRememberPassword} />
                <InputContainerPassword text="Confirm Password" image={LockIcon} setThing={setRememberConfirmPassword} />
            </div>

            {error && 
                <p className="errorWrapper">{error}</p>
            }

            <div className = 'button-wrapper'>
                <button onClick={handleSignup}>
                    Sign Up
                </button>
            </div>
        </div>
    </div>
    );
}