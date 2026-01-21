import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { useState } from "react";
import { getDocs, query, collection, where } from "firebase/firestore";

function Student() {
    const { name } = useParams();
    const [students, setStudents] = useState([]);
    const [loaded, setLoaded] = useState(false);

    const fetchStudent = async () => {
        try {
            const q = query(collection(db, "students"), where("name", "==", name));
            const querySnapshot = await getDocs(q);

            if (!querySnapshot.empty) {
                const studentData = querySnapshot.docs.map((doc) => ({
                    id: doc.id,
                    name: doc.data().name
                }));
                setStudents(studentData);
            }
            setLoaded(true);
        } catch (error) {
            console.error("Error:", error)
        }
    };

    if (!loaded) {
        fetchStudent();
    }

    return (
        <>
            <h1>Student Page</h1>
            {students.length > 0 ? (
                <>
                    <p>Found {students.length} student(s) named {name}:</p>
                    <ul>
                        {students.map((student) => (
                            <li key={student.id}>{student.name}</li>
                        ))}
                    </ul>
                </>
            ) : (
                <p>No students found for {name}.</p>
            )}
            </>
    )
};


export default Student;