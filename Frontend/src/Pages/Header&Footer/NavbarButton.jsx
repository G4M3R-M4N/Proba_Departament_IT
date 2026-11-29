import './NavbarButton.css'

export default function NavbarButton(props)
{
    const {text, onClick} = props;

    return (
        <div className = "buttonWrapper">
            <button onClick = {onClick}>{text}</button>
        </div>
    )
}