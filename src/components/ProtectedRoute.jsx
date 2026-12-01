import { isAuthenticated } from "../services/auth";
import { Navigate, Outlet } from "react-router-dom";
import { useEffect } from "react";
import { ShieldKeyhole } from "@gravity-ui/icons";
import { toaster } from "../services/toaster";
export const ProtectedRoute = () => {
	const authenticated = Boolean(isAuthenticated());
	useEffect(() => {
		if (!authenticated)
			toaster.warning("Please sign in to continue", {
				description: "Please sign in to view this page.",
				icon: ShieldKeyhole,
			});
	}, [authenticated]);
	return authenticated ? <Outlet /> : <Navigate to="/login" replace />;
};
