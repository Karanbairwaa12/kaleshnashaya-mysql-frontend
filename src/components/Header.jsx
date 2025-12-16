
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";

const Header = () => {
    const { user, logout } = useUser();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <header className="bg-white shadow">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <h1 className="text-xl font-bold">My App</h1>
                
                {user && (
                    <div className="flex items-center space-x-4">
                        <span>Welcome, {user.name}</span>
                        <button 
                            onClick={handleLogout}
                            className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;