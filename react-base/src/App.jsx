import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toast } from "@heroui/react";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import SignUp from './pages/SignUp';

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/signin" element={<SignIn />} />
				<Route path="/signup" element={<SignUp />} />
				<Route path="/home" element={<Dashboard />} />
			</Routes>
			<Toast.Provider />
		</BrowserRouter>
	);
}
