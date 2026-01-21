import React, { useEffect } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "./firebase";

function ReadDataComponent() {
  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "items")); // "items" is your Firestore collection name
        querySnapshot.forEach((doc) => {
          console.log(`${doc.id} =>`, doc.data());
        });
      } catch (error) {
        console.error("Error reading data:", error);
      }
    };

    fetchData();
  }, []);

  return <div>Check the console to see Firestore data 🔍</div>;
}

export default ReadDataComponent;
