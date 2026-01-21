import { useState } from "react"

function TodoInput({ onSubmit }) {
    
    const [inputValue, setInputValue] = useState("");   //To hold and update the input value as the user types
    
    const handleSubmitBtn = () => {
        if (inputValue.trim() !== "") { //Checks if the input isn’t empty
            onSubmit(inputValue); //To pass the local inputValue state as a parameter to the parent component
            setInputValue(''); //To reset inputValue to an empty string after submission
        };
    };

    return (
        <>
            <h1>To-Do List</h1>
            <form onSubmit={(event) => {
                event.preventDefault();
                handleSubmitBtn();
            }}>
                <input
                    className="input-box"
                    type="text"
                    placeholder="Plant a task, watch it grow!"
                    value={inputValue}
                    onChange={(event) => setInputValue(event.target.value)}
                />
                <button type="submit">Submit</button>
            </form>
        </>
    );
}

export default TodoInput;
