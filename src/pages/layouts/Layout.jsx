import { Outlet } from "react-router-dom";
import ChatWindow from "../chat-window";
import Sidebar from "../../components/Sidebar";

export default function Layout() {
	return (
		<div className="flex h-screen">
			{/* Sidebar */}
			<Sidebar />

			<Outlet />
		</div>
	);
}
