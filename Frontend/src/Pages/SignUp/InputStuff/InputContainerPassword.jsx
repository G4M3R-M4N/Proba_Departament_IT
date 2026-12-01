import './InputContainer.css'

export default function InputContainerPassword(props) {

    const {text, image, setThing} = props;

    const handleChange = (event) => {
        setThing(event.target.value);
    }

    return(
    <div className = 'input-wrapper'>
        <img src={image} />
        <input type = 'password' placeholder = {text} onChange={handleChange} />
    </div>)
}