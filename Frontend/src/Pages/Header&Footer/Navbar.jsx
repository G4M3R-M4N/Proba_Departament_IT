import './Navbar.css'

import NavbarButton from './NavbarButton.jsx'
import LogoIcon from '../../assets/LogoIcon.svg'

export default function Navbar()
{
    let navButtons;

        navButtons = (
            <>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Register" />
                <NavbarButton text = "Login" />
            </>
        )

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