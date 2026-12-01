// src/services/auth.js
import { endPoints } from "../config/constants";
import { apiClient } from "../lib/apiClient";
import { toaster } from "./toaster";
import { ArrowRightFromSquare } from "@gravity-ui/icons";
const STORAGE_KEY = "userDetails";

function saveUser(userDetails, rememberMe) {
	// Clear both stores first so a session never exists in two places.
	localStorage.removeItem(STORAGE_KEY);
	sessionStorage.removeItem(STORAGE_KEY);

	if (rememberMe) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(userDetails));
	} else {
		sessionStorage.setItem(STORAGE_KEY, JSON.stringify(userDetails));
	}
}

export const getUserDetails = (keyName) => {
	for (const storage of [sessionStorage, localStorage]) {
		try {
			const user = JSON.parse(storage.getItem(STORAGE_KEY));
			if (user && typeof user === "object") return keyName ? (user[keyName] ?? null) : user;
		} catch {
			// Corrupt JSON or blocked storage: try the next source
		}
	}
	return null;
};
export async function login(formValues, { rememberMe = false }) {
	const user = await apiClient.post(endPoints.auth.login, {
		username: formValues?.email, // change according to api supported params
		password: formValues?.password, // change according to api supported params
		expiresInMins: 30, // change according to api supported params
	});

	saveUser(user, rememberMe);
	return { user };
}

export async function signup({ email, password, rememberMe = false }) {
	const user = await apiClient.post(endPoints.auth.signup, {
		username: email,
		password,
		expiresInMins: 30,
	});

	saveUser(user, rememberMe);
	return { user };
}

export function logout(navigate) {
	sessionStorage.removeItem(STORAGE_KEY);
	localStorage.removeItem(STORAGE_KEY);

	toaster.info("Logged out", {
		description: "You've been signed out safely.",
		icon: ArrowRightFromSquare,
	});

	if (navigate) {
		navigate("/login", { replace: true });
	}
}

export const isAuthenticated = () => Boolean(getUserDetails());
