import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
    const [auth, setAuth] = useState(false);
    const [error, setError] = useState("");
    const [name, setName] = useState("");
    const navigate = useNavigate();

    axios.defaults.withCredentials = true;

    useEffect(() => {
        // FIX 1: axios.get does not take a request body like 'values'.
        axios.get('http://localhost:8081/')
            .then(res => {
                if (res.data.Status === "Success") {
                    setAuth(true);
                    setName(res.data.name);
                } else {
                    setAuth(false);
                    setError(res.data.message); 
                    navigate("/login");
                }
            })
            .catch(err => {
                console.log(err);
                navigate("/login");
            });
    }, [navigate]); 

    const handleDelete = () => {
        axios.get('http://localhost:8081/logout')
            .then(res => {
             
                location.reload(true);
            })
            .catch(err => console.log(err));
    }

    return (
        <div className="container mt-4">
            {
                auth ?
                    <div>
                        <h3>You are Authorized, {name}</h3>
                        <button className="btn btn-danger" onClick={handleDelete}>Logout</button>
                    </div>
                    :
                    <div>
                        <h3>{error}</h3>
                        <h3>Please Login Now</h3>
                        <Link to="/login" className="btn btn-primary">Login</Link>
                    </div>
            }
        </div>
    );
}

export default Home;