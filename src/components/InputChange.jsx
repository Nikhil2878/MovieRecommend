import {useState} from "react";
function InputChange(){
    const [text, setText] = useState("");
    const handleChange = (e) => {
        setText(e.target.value);
    }
    return (
        <div>
            <input onChange={handleChange}/>
            <p>You typed : {text}</p>
             </div>
    );
}
export default InputChange;
