import { useParams } from "react-router-dom";

function Student() {
    const { name } = useParams();
    console.log(name)
    return (
        <h2>Welcome, {name}!</h2>
    )
}

export default Student