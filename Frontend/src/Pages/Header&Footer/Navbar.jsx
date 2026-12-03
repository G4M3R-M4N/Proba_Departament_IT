import './Navbar.css'

import NavbarButton from './NavbarButton.jsx'
import LogoIcon from '../../assets/LogoIcon.svg'
import { useNavigate, NavLink } from 'react-router-dom';

export default function Navbar()
{
    const navigate = useNavigate();

    let navButtons;

        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Register" onClick = {() => navigate('/signup')}/>
                <NavbarButton text = "Login" onClick = {() => navigate('/signin')}/>
            </>
        )

    return(
        <div className="top-container">
            <div className = "textAndIcon">
                <p className="name-wrapper">Vlog</p>
               <NavLink to = '/'>
                <img src={LogoIcon} />
               </NavLink> 
            </div>
             <div className='navbarButtons'>
               {navButtons}
            </div>
        </div>
    )
}