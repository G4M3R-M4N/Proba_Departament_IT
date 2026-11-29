import "./Signup.css"
import { useState } from "react"    
import InputContainer from "./InputStuff/InputContainer.jsx"

import FullNameIcon from '../../assets/FullNameIcon.svg'
import MailIcon from '../../assets/MailIcon.svg'
import PhoneIcon from '../../assets/PhoneIcon.svg'
import LockIcon from '../../assets/LockIcon.svg'

import TestoasaIcon from '../../assets/TestoasaBG.svg'
import PhoneIconBG from '../../Assets/TelefonStyleBG.svg'
import ImagineCiudataBG from '../../Assets/ImagineCiudataBG.svg'



export default function Signup() {

    const [rememberName, setRememberName] = useState();
    const [rememberPhone, setRememberPhone] = useState();
    const [rememberEmail, setRememberEmail] = useState();
    const [rememberPassword, setRememberPassword] = useState();
    const [rememberConfirmPassword, setRememberConfirmPassword] = useState();

    return (
    <div className = "signup-page">
        <div className="imgTestoasa">
            <img src= {TestoasaIcon} />
        </div>
        <div className="imgPhone">               
            <img src ={PhoneIconBG} />
        </div>
        <div className="imgCiudata">
            <img src={ImagineCiudataBG}/>
        </div>

        <div className="signup-container">

            <p className="signup-text">Pregatit sa devii influencer IT?</p>
            
            <div className = 'inputs-wrapper'>
                <InputContainer text="Full Name" image={FullNameIcon} setThing={setRememberName} />
                <InputContainer text="Phone Number" image={PhoneIcon} setThing={setRememberPhone} />
                <InputContainer text="Email" image={MailIcon} setThing={setRememberEmail} />
                <InputContainer text="Password" image={LockIcon} setThing={setRememberPassword} />
                <InputContainer text="Confirm Password" image={LockIcon} setThing={setRememberConfirmPassword} />
            </div>

            <div className = 'button-wrapper'>
                <button
                onClick = {() => {
                    console.log(rememberName);
                    console.log(rememberPhone);     
                    console.log(rememberEmail);
                    console.log(rememberPassword);
                    console.log(rememberConfirmPassword);
                    if(rememberPassword === rememberConfirmPassword)
                        console.log("Passwords match");
                    else
                        console.log("Passwords do not match");
                }}
                >
                    Sign Up
                </button>
            </div>
        </div>
    </div>
    );
}