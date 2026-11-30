// src/features/auth/validation.js
import { email, minLength, required, validate } from "../../lib/validation";

// Shared rules, defined once and reused by both schemas.
const emailRules = [required("Email is required"), email("Enter a valid email address")];
const passwordRules = [required("Password is required"), minLength(8, "Password must be at least 8 characters")];

export const signinSchema = {
	email: emailRules,
	password: passwordRules,
};

export const signupSchema = {
	...signinSchema,
	confirmPassword: [required("Please confirm your password")],
};

export const validateSignIn = (values) => validate(values, signinSchema);

export function validateSignup(values) {
	const errors = validate(values, signupSchema);

	// Compare with the password field, which the schema can't see.
	if (!errors.confirmPassword && values.confirmPassword !== values.password) {
		errors.confirmPassword = "Passwords do not match";
	}

	return errors;
}
