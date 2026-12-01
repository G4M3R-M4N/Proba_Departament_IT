import './Footer.css'
import InstagramIcon from '../../Assets/InstagramIcon.svg'
import FacebookIcon from '../../Assets/FacebookIcon.svg'
import YoutubeIcon from '../../Assets/YoutubeIcon.svg'
import TwitchIcon from '../../Assets/TwitchIcon.svg'


export default function Footer()
{
    return (
        <div className='footerContainer'>
            <a href="https://www.instagram.com/lsacbucuresti/"><img src = {InstagramIcon}/></a>
            <a href="https://www.facebook.com/LsacBucuresti/?locale=ro_RO"><img src={FacebookIcon} /></a>
            <a href="https://www.youtube.com/@LSACBucuresti"><img src={YoutubeIcon}/></a>
            <a href="https://www.twitch.tv/lsac_bucuresti"><img src={TwitchIcon}/></a>
        </div>
    )
}