import React, { useState } from "react";
import { db } from "./firebase.js"; // your firebase.js config
import { collection, addDoc, getDocs } from "firebase/firestore";

function AddItemForm() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // stop page refresh

    // mj add
    if (!name.trim() || !price) {
    alert("Please fill out all fields");
    return;
    }

    try {
      await addDoc(collection(db, "items"), {
        name,
        price: parseFloat(price)
      });
      alert("Item added successfully!");

       // ONE LINE TO FETCH AND LOG ALL ITEMS
    (await getDocs(collection(db, "items"))).forEach((doc) => console.log(doc.id, doc.data()));
      setName("");
      setPrice("");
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
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">Add Item</button>
    </form>
  );
}

export default AddItemForm;
