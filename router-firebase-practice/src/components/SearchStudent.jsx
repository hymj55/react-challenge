import { useState } from "react";
import { db } from "../firebase";
import { getDocs, query, collection, where, QuerySnapshot } from "firebase/firestore";

function SearchStudent() {
    const [searchName, setSearchName] = useState(""); // 검색 입력 상태값
    const [students, setStudents] = useState([]); //조회된 학생 목록
    const [searched, setSearched] = useState(false); //검색 실행여부

    const handleSearch = async (e) => {
        e.preventDefault();
        if (searchName.trim() === "") return;

        try {
            const q = query(collection(db, "students"), where("name", "==", searchName.trim()));
            const querySnapshot = await getDocs(q);
            const studentsData = querySnapshot.docs.map((doc) => ({
                id: doc.id,
                name: doc.data().name,
            }));
            setStudents(studentsData);
            setSearched(true);
        } catch (error) {
            console.error("Error:", error);
        }
    }


    return (
        <>
            <h1>Search Students</h1>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    placeholder="Enter student name"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>
                {searched ? (
                    students.length > 0 ? (
                        <>
                            <p>Found {students.length} student(s) named {searchName}:</p>
                            <ul>
                                {students.map((student) => (
                                    <li key={student.id}>{ student.name}</li>
                                ) )}
                            </ul>
                        </>
                        ) : (
                                <p>No students found for { searchName}.</p>
                        )
                    ) : (
                            <p>Please enter a name to search.</p>
                )}            
        </>
    );
}

export default SearchStudent;