import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Student from './components/Student.jsx'

function App() {
  const statusStyle = ({ isActive }) => ({
    marginRight: 20,
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "cornflowerblue" : "grey"
    })

  return (
    
    <BrowserRouter>
        <nav>
          <NavLink to="/" style={statusStyle}>Home</NavLink>
          <NavLink to="/about" style={statusStyle}>About</NavLink>
          <NavLink to="/student/Myungjeong" style={statusStyle}>Student</NavLink> 
        </nav>


        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about" element={<About />} />
          <Route path="/student/:name" element={<Student />}/>
      </Routes>
      </BrowserRouter>
    
  )
}

export default App
