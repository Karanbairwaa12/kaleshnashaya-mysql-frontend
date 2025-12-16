import "./App.css";

import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes";
import { Toaster } from "react-hot-toast";
import AuthProvider from "./providers/AuthProviders";

function App() {
	return (
		<BrowserRouter>
			<Toaster position="bottom-right" />
			<AuthProvider>
				<AppRoutes />
			</AuthProvider>
		</BrowserRouter>
	);
}

export default App;
