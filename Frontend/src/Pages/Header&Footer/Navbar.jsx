import './Navbar.css'

import NavbarButton from './NavbarButton.jsx'
import LogoIcon from '../../assets/LogoIcon.svg'
import { useNavigate, NavLink, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function Navbar()
{
    const navigate = useNavigate();
    const location = useLocation();
    const [user, setUser] = useState(null);

    useEffect(() => 
    {
        const savedUser = localStorage.getItem("user");
        setUser(savedUser ? JSON.parse(savedUser) : null);
    }, [location]);

    const handleLogout = () =>
    {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/signin")
    }

    let navButtons;
    if(localStorage.getItem("user") === null)
    {
        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Register" onClick = {() => navigate('/signup')}/>
                <NavbarButton text = "Login" onClick = {() => navigate('/signin')}/>
            </>
        )
    }
    else
    {
        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Profile" onClick = {() => {}}/>
                <NavbarButton text = "Logout" onClick = {handleLogout}/>
            </>
        )
    }

    return(
        <div className="top-container">
            <div className = "textAndIcon">
                <p className="name-wrapper">Vlog</p>
               <NavLink to = '/'>
                <img src={LogoIcon} />
               </NavLink> 
            </div>
             <div className='navbarButtons'>
                <NavbarButton text = "Search" />
                {
                    user ? (
                        <>
                            <NavbarButton text = "Profile" onClick = {() => {}}/>
                            <NavbarButton text = "Logout" onClick = {handleLogout}/>
                        </>
                    ) : (
                        <>
                            <NavbarButton text = "Register" onClick = {() => navigate('/signup')}/>
                            <NavbarButton text = "Login" onClick = {() => navigate('/signin')}/>
                        </>
                    )
                }
            </div>
        </div>
    )
}