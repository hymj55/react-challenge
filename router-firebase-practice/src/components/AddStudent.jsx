import { useState } from "react";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

function AddStudent({ onAdd }) {
    const [name, setName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (name.trim() === "") return;

        try {
            await addDoc(collection(db, "students"), {
                name: name.trim(),
            })
            setName("");
            onAdd();
        } catch (error) {
            console.error("Error:", error);
        }
    }

    return (
        <>
            <h1>Add New Student</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Enter student name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <button type="submit">Add</button>
            </form>
        </>
    );
}

export default AddStudent;