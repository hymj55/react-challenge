import { BrowserRouter, Link, NavLink, Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import User from './components/User.jsx'
import SearchComponent from './SearchComponent.jsx'
import Team from './components/Team.jsx'

function App() {
  const linkStyle = ({ isActive }) => ({
    margin: "0 10px",
    textDecoration: "none",
    color: isActive ? "green" : "grey",
    fontWeight: isActive ? "bold" : "normal"
    })

  return (
    <>
      <BrowserRouter>
        <nav>
          <NavLink to="/" style={linkStyle}>Home</NavLink> 
          <NavLink to="/about" end style={linkStyle}>About</NavLink>
          <NavLink to="/about/team" end style={linkStyle}>Team</NavLink>
          <NavLink to="/search" style={linkStyle}>Search</NavLink> 
          {/* <Link to="/about" style={{ marginRight: 10 }}>About</Link> */}
          <Link to="/user/Mj?location=Canada" style={{ marginRight: 10 }}>User</Link> 
        </nav>


        <Routes>
          <Route path="/" element={<Home />}/>
          <Route path="/about" element={<About />} />
          <Route path="/about/team" element={<Team />}/>
          <Route path="/user/:name" element={<User />} />
          <Route path="/search" element={<SearchComponent />} />
        </Routes>
      </BrowserRouter>
    </>
  ) 
}

export default App
