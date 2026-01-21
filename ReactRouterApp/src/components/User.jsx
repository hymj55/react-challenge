import { useParams, useSearchParams } from "react-router-dom"

function User() {
    const { name } = useParams();
    // const a = useParams();
    // console.log(a);
    // console.log(a.name);
    const [searchParams] = useSearchParams();
    const location = searchParams.get("location");

    return (
        <div>
            <h2>Welcome {name}, {location} to the User Page!!</h2>
            
        </div>
    )
}

export default User