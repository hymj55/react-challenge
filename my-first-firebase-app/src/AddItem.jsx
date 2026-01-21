import React, { useState } from "react";
import { db } from "./firebase.js"; // your firebase.js 
import { collection, addDoc, getDocs } from "firebase/firestore";

function AddItemForm() {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const handleSubmit = async (e) => {
    e.preventDefault(); // stop page refresh
    try {
            await addDoc(collection(db, "items"), {
                name,
                price
        });
        alert("Item added successfully!");
        setName("");    //to reset
        setPrice("");
        (await getDocs(collection(db, "items"))).forEach((doc) => console.log(doc.id, doc.data())); //forEach 대신 뭔가를 더 조작하려면 map 이용
        } catch (err) {
        console.error("Error adding document:", err);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
        <input
            type="text"
            placeholder="Item name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            />
            
        <input
            type="text"
            placeholder="Item price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
        />
        <button type="submit">Add Item</button>
        </form>
    );
    }

export default AddItemForm;