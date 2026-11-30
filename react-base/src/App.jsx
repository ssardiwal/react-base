import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toast } from "@heroui/react";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";

export default function App() {
	return (
		<BrowserRouter>
			<Routes>
				<Route path="/signin" element={<SignIn />} />
				<Route path="/signup" element={<SignUp />} />
			</Routes>
			<Toast.Provider />
		</BrowserRouter>
	);
}
