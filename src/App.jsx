import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toast } from "@heroui/react";
import Dashboard from "./pages/Dashboard";
import SignUp from "./pages/SignUp";
import { useOnlineStatus } from "./hooks/userOnlineStatus";
import Login from "./pages/Login";
import { ProtectedRoute } from "./components/ProtectedRoute";

export default function App() {
	useOnlineStatus();
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/" element={<Navigate to="/login" replace />} />
				<Route path="/login" element={<Login />} />
				<Route path="/signup" element={<SignUp />} />

				<Route element={<ProtectedRoute />}>
					<Route path="/dashboard" element={<Dashboard />} />
				</Route>

				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
			<Toast.Provider />
		</BrowserRouter>
	);
}
