import { db } from "../firebase";
import { useState } from "react";
import { getDocs, collection } from "firebase/firestore";

function StudentList() {
    const [students, setStudents] = useState([]); // Holds and updates student lists (default is empty list)
    
    const loadStudents = async () => {
        try {
            // Retreive student list(name/course)from the students db
            const querySnapshot = await getDocs(collection(db, "students"));
            
            // Holds student list(name/course) through looping the list
            const studentData = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                name: doc.data().name,
                course: doc.data().course,
            }));

            // Updates studentData(list) whenever it changes
            setStudents(studentData); 
                        
        } catch (error) {
            console.error("Error loading student list:", error);
        };
    }

return (
    <>    
        <button type="button"
            style={styles.button}
            onClick={loadStudents}>Load Students</button>
        <ul>
            {students.map((student) => (
                <li key={student.id}>Student Name: {student.name}, Course: {student.course}</li>
            ))}
        </ul>                
    </>
)
}

export default StudentList;


const styles = {
button: {
    padding: "12px",
    margin: "10px",
    backgroundColor: "rgb(210 133 25)",
    color: "#fff",
    fontSize: "15px",
    fontWeight: "bold",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    transition: "background 0.3s",
}
};