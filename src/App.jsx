import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toast } from "@heroui/react";
import SignIn from "./pages/SignIn";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/login" replace />} />
				<Route path="/login" element={<SignIn />} />
				<Route path="/signup" element={<SignUp />} />

				{/* <Route element={<ProtectedRoute />}> */}
				<Route path="/dashboard" element={<Dashboard />} />
				{/* </Route> */}

				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
			<Toast.Provider />
		</BrowserRouter>
	);
}
