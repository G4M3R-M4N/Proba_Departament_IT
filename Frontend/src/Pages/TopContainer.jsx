import './TopContainer.css'
import LogoIcon from '../assets/LogoIcon.svg'

export default function TopContainer()
{
    return(
        <div className="top-container">
            <div className = "TextAndIcon">
                <p className="name-wrapper">Vlog</p>
                <img src={LogoIcon} />
            </div>
        </div>
    )
}