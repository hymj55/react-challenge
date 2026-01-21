import React, { useState } from "react";
import { db } from "../firebase";
import { addDoc, collection } from "firebase/firestore";

function StudentForm() {
const [name, setName] = useState("");   //Holds and updates user input(name) value
const [course, setCourse] = useState("");   //Holds and updates user input(course) value

const handleSubmit = (e) => {
    e.preventDefault(); //prevent refresh the page
    if (name.trim() === "") return;     //return and do not save the data if user enter blank on the name input

    //collection name is "students" and add the input data(removed whitespace) on the firestore db
    try {
        addDoc(collection(db, "students"), { 
            name: name.trim(),
            course: course.trim(),
        });    
    } catch (error) {
        console.error("Error submitting form:", error);
    }
    setName("");    // Clear name input field after form submission
    setCourse("");  // Clear course input field after form submission
    
};
        
return (
    <div style={styles.wrapper}>
    <div style={styles.card}>
        <h2 style={styles.title}>Add Student</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.formGroup}>
            <label style={styles.label}>Name</label>
            <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            style={styles.input}
            required
            />
        </div>

        <div style={styles.formGroup}>
            <label style={styles.label}>Course</label>
            <input
            type="text"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            placeholder="Enter course name"
            style={styles.input}
            required
            />
        </div>

        <button type="submit" style={styles.button}>Add</button>
        </form>
    </div>
    </div>
);
}

const styles = {
wrapper: {
    display: "flex",
    justifyContent: "center",
    marginTop: "40px",
},
card: {
    backgroundColor: "#f9f9f9",
    padding: "30px",
    borderRadius: "10px",
    width: "100%",
    maxWidth: "400px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    border: "1px solid #e3e3e3",
},
title: {
    textAlign: "center",
    color: "#222",
    marginBottom: "20px",
},
form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
},
formGroup: {
    display: "flex",
    flexDirection: "column",
},
label: {
    marginBottom: "6px",
    fontSize: "14px",
    fontWeight: "600",
    color: "#333",
},
input: {
    padding: "10px",
    fontSize: "14px",
    border: "1px solid #ccc",
    borderRadius: "6px",
},
button: {
    padding: "12px",
    backgroundColor: "rgb(210 133 25)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s",
},
};

export default StudentForm;
