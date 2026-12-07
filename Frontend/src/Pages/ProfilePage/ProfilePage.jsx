import './ProfilePage.css'
import PFP from '../../Assets/PFP.svg'
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function ProfilePage()
{
    const {id} = useParams();
    const [user, getUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [videos, setVideos] = useState([]);

    const savedUser = localStorage.getItem("user");
    const currentUser = savedUser ? JSON.parse(savedUser) : null;
    const ownProfile = currentUser && currentUser.id === id;

    useEffect(() => {
        const fetchProfile = async () => {
            setLoading(true);
            try {
                const [userResponse, videoResponse] = await Promise.all([
                    fetch(`http://localhost:2007/users/${id}`),
                    fetch(`http://localhost:2007/users/${id}/videos`)
                ]);

                if(userResponse.ok)
                {
                    const userData = await userResponse.json();
                    getUser(userData);
                }
                else
                {
                    console.log("Nu s-a gasit cont");
                }
                if(videoResponse.ok)
                {
                    const videoData = await videoResponse.json();
                    setVideos(videoData);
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
                            <div className = "profileButtons">
                            <button>Edit profile</button>
                            <button>Upload video</button>
                            </div>
                        }
                    </div>
                </div>

                <div className="videos">
                    {videos.length == 0 ?
                    (<p className='noVideos'>No videos :(</p>) :
                    (
                        videos.map((video) => (
                            <div key = {video.id} className='videoCard'>
                                <video 
                                src = {`http://localhost:2007${video.videoURL}`}
                                controls
                                preload="metadata"
                                />
                                <div className="videoInfo">
                                    <p>{video.title}</p>
                                </div>
                            </div>
                        ))
                    )
                }
                </div>
            </div>
        </div>
    )
}