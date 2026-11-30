// src/hooks/useForm.js
import { useCallback, useState } from "react";

export function useForm({ initialValues, validate, onSubmit }) {
	const [values, setValues] = useState(initialValues);
	const [errors, setErrors] = useState({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = useCallback((e) => {
		const { name, value } = e.target;
		setValues((prev) => ({ ...prev, [name]: value }));
		setErrors((prev) => ({ ...prev, [name]: undefined }));
	}, []);

	const handleSubmit = useCallback(
		async (e) => {
			e.preventDefault();

			const validationErrors = validate(values);
			setErrors(validationErrors);
			if (Object.keys(validationErrors).length > 0) return;

			setIsSubmitting(true);
			try {
				await onSubmit(values);
			} finally {
				setIsSubmitting(false);
			}
		},
		[values, validate, onSubmit],
	);

	return { values, errors, isSubmitting, handleChange, handleSubmit };
}
