// src/services/auth.js
import { endPoints } from "../config/constants";
import { apiClient, setAuthToken } from "../lib/apiClient";

const STORAGE_KEY = "user";

let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? sessionStorage.getItem(STORAGE_KEY) ?? "null");
setAuthToken(currentUser?.accessToken);

function saveUser(user, rememberMe) {
	currentUser = user;
	setAuthToken(user?.accessToken);

	// Clear both stores first so a session never exists in two places.
	localStorage.removeItem(STORAGE_KEY);
	sessionStorage.removeItem(STORAGE_KEY);

	if (user) {
		const storage = rememberMe ? localStorage : sessionStorage;
		storage.setItem(STORAGE_KEY, JSON.stringify(user));
	}
}

export async function login({ email, password, rememberMe = false }) {
	const data = await apiClient.post(endPoints.auth.login, {
		username: "emilys",
		password: "emilyspass",
		expiresInMins: 30,
	});

	const user = {
		id: data?.id,
		username: data?.username,
		email: data?.email,
		firstName: data?.firstName,
		lastName: data?.lastName,
		image: data?.image,
		accessToken: data?.accessToken,
	};

	saveUser(user, rememberMe);
	return { user };
}

export async function signup({ email, password, rememberMe = false }) {
	const data = await apiClient.post(endPoints.auth.signup, {
		username: email,
		password,
		expiresInMins: 30,
	});

	const user = {
		id: data?.id,
		username: data?.username,
		email: data?.email,
		firstName: data?.firstName,
		lastName: data?.lastName,
		image: data?.image,
		accessToken: data?.accessToken,
	};

	saveUser(user, rememberMe);
	return { user };
}

export function logout() {
	saveUser(null, false);
}

export const getCurrentUser = () => currentUser;

export const isAuthenticated = () => currentUser !== null;
