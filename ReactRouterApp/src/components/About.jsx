import { useNavigate } from "react-router-dom"

function About() {
    const navigate = useNavigate();
    
    return (
        <div>
            <h2>Welcome to the About Page!!</h2>
            <button onClick={()=>{navigate('/')}}>Use Navigate test</button>
        </div>
    )
}

export default About