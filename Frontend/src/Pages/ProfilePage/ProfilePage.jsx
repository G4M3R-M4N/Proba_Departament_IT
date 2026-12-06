import './ProfilePage.css'
import PFP from '../../Assets/PFP.svg'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProfilePage()
{
    const {id} = useParams();
    const [user, getUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const savedUser = localStorage.getItem("user");
    const currentUser = savedUser ? JSON.parse(savedUser) : null;
    const ownProfile = currentUser && currentUser.id === id;

    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const response = await fetch(`http://localhost:2007/users/${id}`);
                const data = await response.json();


                if(response.ok)
                {
                    getUser(data);
                }
                else
                {
                    console.log("Nu s-a gasit cont");
                }
            }
            catch(error)
            {
                console.log("Serverul C# nu raspunde");
            }
            finally
            {
                setLoading(false);
            }
            }
        fetchProfile();
    }, [id]);
    
    if(loading) return <p>Loading</p>;
    if(!user) return <p>Utilizatoril nu exista</p>

    return(
        <div className='profilePage'>
            <div className="profilePageContainer">
                <div className="profileInfo">
                    <img src = {PFP}/>
                    <div className="nameAndUpdate">
                        <div className="textContainer">
                            <h1>{user.username}</h1>
                            <h2>Followers</h2>
                        </div>
                        {
                            ownProfile &&
                            <button>Edit profile</button>
                        }
                    </div>
                </div>

                <div className="videos"> 
                </div>
            </div>
        </div>
    )
}