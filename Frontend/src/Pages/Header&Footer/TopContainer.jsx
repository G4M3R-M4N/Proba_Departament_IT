import './TopContainer.css'

import NavbarButton from './NavbarButton.jsx'
import LogoIcon from '../../assets/LogoIcon.svg'

export default function Navbar(props)
{
    const {isLoggedIn, onLogout} = props;

    let navButtons;
    if(isLoggedIn)
    {
        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Profile" />
                <NavbarButton text = "Logout" onClick = {() => {
                    console.log("Logout");
                    onLogout();
                }} />
            </>
        )
    }
    else
    {
        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Register" />
                <NavbarButton text = "Login" />
            </>
        )
    }

    return(
        <div className="top-container">
            <div className = "textAndIcon">
                <p className="name-wrapper">Vlog</p>
                <img src={LogoIcon} />
            </div>
             <div className='navbarButtons'>
               {navButtons}
            </div>
        </div>
    )
}