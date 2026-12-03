import "./Signin.css"
import { useState } from "react"    



export default function Signin() {

    return (
    <div className = "signin-page">
        
        <div className="signin-container">

            <p className="signin-text">Bine ai revenit influencer IT!</p>
            
            <div className = 'inputs-wrapper'>
                
            </div>

            <div className = 'button-wrapper'>
                <button onClick={() => {console.log("Logged In")}}>
                    Log In
                </button>
            </div>
        </div>
    </div>
    );
}