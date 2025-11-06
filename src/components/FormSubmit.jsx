import {useState} from 'react';
function FormSubmit(){
    const [name,setName] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Form submitted with ${name}`);
    }
    return (
        <form onSubmit={handleSubmit}>
            <input onChange={(e) => setName(e.target.value)} />
            <button type="submit">Submit</button>
        </form>
    );
}

export default FormSubmit;
