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

    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState([]);

    useEffect(() => 
    {
        const savedUser = localStorage.getItem("user");
        setUser(savedUser ? JSON.parse(savedUser) : null);
        setShowSearch(false);
        setSearchQuery("");
        setSearchResults([]);
    }, [location]);

    useEffect(() => 
    {
        if (!searchQuery.trim()) 
        {
            setSearchResults([]);
            return;
        }

        const timer = setTimeout(async () => 
        {
            try 
            {
                const response = await fetch(
                    `http://localhost:2007/users/search?query=${encodeURIComponent(searchQuery)}`
                );
                if (response.ok) 
                {
                    const data = await response.json();
                    setSearchResults(data);
                }
            } 
            catch (error) 
            {
                console.log("Serverul C# nu raspunde");
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchQuery]);

    const handleLogout = () =>
    {
        localStorage.removeItem("user");
        setUser(null);
        navigate("/signin")
    }

    return(
        <div className="top-container">
            <div className="textAndIcon">
                <p className="name-wrapper">Vlog</p>
                <NavLink to='/'>
                    <img src={LogoIcon} />
                </NavLink> 
            </div>
            <div className='navbarButtons'>
                {showSearch && (
                    <div className="navbarSearch">
                        <input
                            type="text"
                            className="searchInput"
                            placeholder="Search username..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            autoFocus
                        />
                        {searchResults.length > 0 && (
                            <div className="searchResults">
                                {searchResults.map((result) => (
                                    <div
                                        key={result.id}
                                        className="searchResultItem"
                                        onClick={() => navigate('/profile/' + result.id)}
                                    >
                                        <p>{result.username}</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
                <NavbarButton 
                    text="Search" 
                    onClick={() => {
                        setShowSearch(!showSearch);
                        setSearchQuery("");
                        setSearchResults([]);
                    }} 
                />
                {
                    user ? (
                        <>
                            <NavbarButton text="Profile" onClick={() => navigate('/profile/' + user.id)}/>
                            <NavbarButton text="Logout" onClick={handleLogout}/>
                        </>
                    ) : (
                        <>
                            <NavbarButton text="Register" onClick={() => navigate('/signup')}/>
                            <NavbarButton text="Login" onClick={() => navigate('/signin')}/>
                        </>
                    )
                }
            </div>
        </div>
    )
}