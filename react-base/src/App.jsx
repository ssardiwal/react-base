import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toast } from "@heroui/react";
import Login from "./pages/Login";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/login" element={<Login />} />
			</Routes>
			<Toast.Provider />
		</BrowserRouter>
	);
}
