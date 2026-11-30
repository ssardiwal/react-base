// src/lib/validation.js
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function required(message) {
	return function checkRequired(value) {
		const isEmpty = !value || value.trim() === "";
		return isEmpty ? message : undefined;
	};
}

export function email(message) {
	return function checkEmail(value) {
		const isValid = EMAIL_PATTERN.test((value ?? "").trim());
		return isValid ? undefined : message;
	};
}

export function minLength(length, message) {
	return function checkMinLength(value) {
		const isLongEnough = (value ?? "").length >= length;
		return isLongEnough ? undefined : message;
	};
}

export function validate(values, schema) {
	const errors = {};

	for (const [field, rules] of Object.entries(schema)) {
		const fieldValue = values[field];

		for (const rule of rules) {
			const error = rule(fieldValue);
			if (error) {
				errors[field] = error;
				break;
			}
		}
	}

	return errors;
}
