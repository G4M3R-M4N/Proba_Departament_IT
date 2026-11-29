import './NavbarButton.css'

export default function NavbarButton(props)
{
    const {text, func} = props;

    return (
        <div className = "buttonWrapper">
            <button>{text}</button>
        </div>
    )
}