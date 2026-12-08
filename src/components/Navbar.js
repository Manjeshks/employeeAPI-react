import { useAuth } from "../context/AuthContext";

function Navbar() {
    const {loggedInUsername} = useAuth();
    return(
        <div className="bg-blue-700 text-white p-4 flex justify-between">
            <h1 className="text-xl font-bold">
                Employee Management
            </h1>
            <h2> Welcome {loggedInUsername || "Admin"} </h2>
        </div>
    );
}

export default Navbar;
