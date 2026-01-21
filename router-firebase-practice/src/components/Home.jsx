import { useState } from "react";
import { Link } from "react-router-dom";
import { db } from "../firebase";
import { getDocs, collection, query, orderBy, deleteDoc, doc, updateDoc } from "firebase/firestore";

function Home({ refresh }) {
    const [students, setStudents] = useState([]);
    const [loaded, setLoaded] = useState(false);
    const [editId, setEditId] = useState(null); //수정 중인 학생 ID
    const [editName, setEditName] = useState(""); //수정 입력값 상태

    const fetchStudents = async () => {
        try {
            const q = query(collection(db, "students"), orderBy("name")); // 참조하는 컬렉션명이 "student"인것
            const querySnapshot = await getDocs(q);
            const studentsData = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                name: doc.data().name,
            }));
            setStudents(studentsData);
            setLoaded(true);
            setEditId(null); //수정 모드 초기화
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleDelete = async (id) => {
        try {
            await deleteDoc(doc(db, "students", id));
            fetchStudents(); // 삭제 후 목록 새로고침
        } catch (error) {
            console.error("Error:", error);
        }
    }

    const handleEdit = (id, currentName) => {
        setEditId(id); //수정 모드 활성화
        setEditName(currentName); // 현재 이름으로 입력창 초기화
    };

    const handleUpdate = async (id) => {
        if (editName.trim() === "") return;
        try {
            await updateDoc(doc(db, "students", id), {
                name: editName.trim(),
            });
            fetchStudents(); // 수정 후 목록 새로고침
        } catch (error) {
            console.error("Error:", error);
        }
    };

    const handleCancelEdit = () => {
        setEditId(null); //수정 모드 종료
        setEditName("");
    };

    if (!loaded || refresh) {
        fetchStudents();
    }

    return (
        <>
            <h1>Student Portal</h1>
            <p>Welcome to the Student Portal! View students below.</p>
            <Link to="/add">Add a New Student</Link>
            <h2>Students List</h2>
            <ul>
                {students.length === 0 ? (
                    <li>No students found.</li>
                ) : (
                        students.map((student) => (
                            <li key={student.id}>
                                <Link to={`/student/${student.name}`}>{student.name}</Link>
                                <button onClick={() => handleDelete(student.id)}
                                        style={{marginLeft: "10px"}}>Delete</button>
                        </li>
                    ))
                )}
            </ul>
        </>
    );
}

export default Home;