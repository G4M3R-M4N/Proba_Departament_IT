import './TopContainer.css'

import NavbarButton from './NavbarButton.jsx'
import LogoIcon from '../../assets/LogoIcon.svg'

export default function TopContainer()
{
    return(
        <div className="top-container">
            <div className = "textAndIcon">
                <p className="name-wrapper">Vlog</p>
                <img src={LogoIcon} />
            </div>
            <div className='navbarButtons'>
                <NavbarButton text = "Search" />
                <NavbarButton text = "Login" />
                <NavbarButton text = "Register" />
            </div>
        </div>
    )
}