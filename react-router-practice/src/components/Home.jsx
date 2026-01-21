import { useNavigate } from "react-router-dom"

function Home() {

    const navigate = useNavigate();
    return (
        <>
            <h2>Welcome to the Conestoga college student portal!!!</h2>
            {/* <button onClick={() => navigate("/about")}>About</button> */}
            </>
    )
}   

export default Home