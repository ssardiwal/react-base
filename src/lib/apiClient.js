import axios from "axios";
import { toaster } from "../services/toaster.jsx";
import { getUserDetails } from "../services/auth.js";
const BASE_URL = import.meta.env.VITE_API_URL;
const configuredTimeout = Number(import.meta.env.VITE_DEFAULT_TIMEOUT_MS ?? import.meta.env.DEFAULT_TIMEOUT_MS);
const DEFAULT_TIMEOUT_MS =
	Number.isFinite(configuredTimeout) && configuredTimeout > 0 ? configuredTimeout : 10000;

export const apiClient = axios.create({
	baseURL: BASE_URL,
	timeout: DEFAULT_TIMEOUT_MS,
	headers: { "Content-Type": "application/json" },
});

export class ApiError extends Error {
	constructor(msg, status, data = null) {
		super(msg);
		this.name = "ApiError";
		this.status = status;
		this.data = data;
	}
}

apiClient.interceptors.request.use(
	(config) => {
		const token = getUserDetails("accessToken");
		if (token) {
			config.headers.Authorization = "Bearer " + token;
		} else {
			delete config.headers.Authorization;
		}
		return config;
	},
	(error) => Promise.reject(error),
);
// Returns response data directly and converts every failure into an ApiError.
apiClient.interceptors.response.use(
	(response) => response.data,
	(error) => {
		if (error.code === "ECONNABORTED") {
			return Promise.reject(new ApiError("Request timed out", 408));
		}

		if (!error.response) {
			return Promise.reject(new ApiError("Network error. Check your connection.", 0));
		}
		if (error.status === 400) {
			toaster.error("Error 400: Bad Request", error?.response?.data?.message, "Dimiss");
		}
		if (error.status === 401) {
			toaster.error("Error 401: Unauthorized Access", error?.response?.data?.message, "Dimiss");
		}

		const { status, data } = error.response;
		return Promise.reject(new ApiError(data?.message ?? "Request failed", status, data));
	},
);
