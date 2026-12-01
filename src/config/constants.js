const APP_NAME = import.meta.env.VITE_APP_NAME || "React Base";

const endPoints = {
	auth: {
		login: "/auth/login",
		signup: "/auth/signup",
	},
};
export { APP_NAME, endPoints };
