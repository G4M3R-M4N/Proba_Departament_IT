import { useNavigate } from 'react-router-dom'
import './PageNotFound.css'
import Footer from '../Header&Footer/Footer.jsx'

export default function PageNotFound()
{
    const navigate = useNavigate();

    return(
        <div className="pageNotFoundContainer"> 
            <div className="textContainer">
                <p>NO PAGE FOUND</p>
                <button onClick={ () => navigate('/')}>Return to homepage</button>
            </div>
        </div>
    )
}