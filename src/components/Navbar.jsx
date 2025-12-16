import { Link, useNavigate } from "react-router-dom";
import { useUser } from "../context/userContext";

const Navbar = () => {
	const navigate = useNavigate();
	const { user, logout } = useUser();

	const handleLogout = () => {
		logout();
		navigate("/login");
	};

	return (
		<nav className="navbar">
			<div className="nav-left">
				<Link to="/home">Home</Link>
				<Link to="/about">About</Link>
				<Link to="/profile">Profile</Link>
			</div>

			<div className="nav-right">
				{user ? (
					<>
						<span>Welcome, {user.name}</span>
						<button onClick={handleLogout}>Logout</button>
					</>
				) : (
					<Link to="/login">Login</Link>
				)}
			</div>
		</nav>
	);
};

export default Navbar;
