import './Homepage.css'
import Logo from '../../Assets/LogoHomepage.svg'
import Navbar from '../Header&Footer/Navbar'
import Footer from '../Header&Footer/Footer'

export default function Homepage()
{
    return(
        <div className='mainContainer'>
            <div className="logoContainer">
                <img src = {Logo}/>
                <p>VLOGS</p>
            </div>
             <div className="bigLine">
                <p>Bine ai venit la platforma de vloguri a departamentului de IT!</p>
            </div>

            <Footer/>
        </div>
    )
}