import { useState } from "react";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import "./App.css";
import Home from "./components/Home.jsx";
import AddStudent from "./components/AddStudent.jsx";
import Student from "./components/Student.jsx";
import SearchStudent from "./components/SearchStudent.jsx";

function App() {
  const [refresh, setRefresh] = useState(false);

  const triggerRefresh = () => {
    setRefresh(!refresh);
  };

  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>Home</NavLink>
        <NavLink to="/add" className={({ isActive }) => (isActive ? "active" : "")}>Add Student</NavLink>
        <NavLink to="/search" className={({ isActive }) => (isActive ? "active" : "")}>Search Students</NavLink>
      </nav>
      <Routes>
        <Route path="/" element={<Home refresh={refresh} />} />
        <Route path="/add" element={<AddStudent onAdd={triggerRefresh} />} />
        <Route path="/student/:name" element={<Student />} />
        <Route path="/search" element={<SearchStudent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;